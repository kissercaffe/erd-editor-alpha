import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  ReactFlowProvider,
  ReactFlowInstance,
} from 'reactflow';
import 'reactflow/dist/style.css';

import { TableNode as TableNodeComponent } from '@/components/TableNode';
import { Toolbar } from '@/components/Toolbar';
import { Sidebar } from '@/components/Sidebar';
import { TableListSidebar } from '@/components/TableListSidebar';
import { TableNode } from '@/types/table';

const nodeTypes = {
  tableNode: TableNodeComponent,
};

function FlowCanvas() {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const [reactFlowInstance, setReactFlowInstance] = useState<ReactFlowInstance | null>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedTable, setSelectedTable] = useState<TableNode | null>(null);
  const [tables, setTables] = useState<Map<string, TableNode>>(new Map());

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const onInit = (instance: ReactFlowInstance) => {
    setReactFlowInstance(instance);
  };

  const handleTableEdit = useCallback(
    (id: string) => {
      setTables((prev) => {
        const table = prev.get(id);
        if (table) {
          setSelectedTable(table);
        }
        return prev;
      });
    },
    []
  );

  const handleTableDelete = useCallback(
    (id: string) => {
      setNodes((nds) => nds.filter((n) => n.id !== id));
      setEdges((eds) => eds.filter((e) => e.source !== id && e.target !== id));
      setTables((prev) => {
        const newMap = new Map(prev);
        newMap.delete(id);
        return newMap;
      });
      setSelectedTable((prev) => (prev?.id === id ? null : prev));
    },
    [setNodes, setEdges]
  );

  const addTable = useCallback(() => {
    const newTable: TableNode = {
      id: `table-${Date.now()}`,
      name: '新しいテーブル',
      columns: [],
      position: { x: 250, y: 250 },
    };

    const newNode: Node = {
      id: newTable.id,
      type: 'tableNode',
      position: newTable.position,
      data: {
        table: newTable,
        onEdit: handleTableEdit,
        onDelete: handleTableDelete,
      },
    };

    setNodes((nds) => [...nds, newNode]);
    setTables((prev) => new Map(prev).set(newTable.id, newTable));
    setSelectedTable(newTable);
  }, [setNodes, handleTableEdit, handleTableDelete]);

  const updateTable = useCallback(
    (updatedTable: TableNode) => {
      setTables((prev) => new Map(prev).set(updatedTable.id, updatedTable));

      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === updatedTable.id) {
            return {
              ...node,
              data: {
                ...node.data,
                table: updatedTable,
                onEdit: handleTableEdit,
                onDelete: handleTableDelete,
              },
            };
          }
          return node;
        })
      );

      setSelectedTable(null);
    },
    [setNodes, handleTableEdit, handleTableDelete]
  );

  const handleZoomIn = () => {
    reactFlowInstance?.zoomIn();
  };

  const handleZoomOut = () => {
    reactFlowInstance?.zoomOut();
  };

  const handleFitView = () => {
    reactFlowInstance?.fitView();
  };

  const handleExport = () => {
    const data = {
      tables: Array.from(tables.values()),
      edges: edges,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'er-diagram.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            if (data.tables && data.edges) {
              const newTables = new Map<string, TableNode>(
                data.tables.map((t: TableNode) => [t.id, t])
              );
              setTables(newTables);

              const newNodes: Node[] = data.tables.map((table: TableNode) => ({
                id: table.id,
                type: 'tableNode',
                position: table.position,
                data: {
                  table,
                  onEdit: handleTableEdit,
                  onDelete: handleTableDelete,
                },
              }));

              setNodes(newNodes);
              setEdges(data.edges);
            }
          } catch (error) {
            console.error('Failed to import:', error);
            alert('ファイルの読み込みに失敗しました');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleSave = () => {
    localStorage.setItem('er-diagram-nodes', JSON.stringify(nodes));
    localStorage.setItem('er-diagram-edges', JSON.stringify(edges));
    localStorage.setItem('er-diagram-tables', JSON.stringify(Array.from(tables.entries())));
    alert('保存しました');
  };

  const handleLoad = () => {
    const savedNodes = localStorage.getItem('er-diagram-nodes');
    const savedEdges = localStorage.getItem('er-diagram-edges');
    const savedTables = localStorage.getItem('er-diagram-tables');

    if (savedNodes && savedEdges && savedTables) {
      const loadedTables = new Map<string, TableNode>(JSON.parse(savedTables));
      setTables(loadedTables);
      
      const parsedNodes: Node[] = JSON.parse(savedNodes);
      const updatedNodes = parsedNodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          onEdit: handleTableEdit,
          onDelete: handleTableDelete,
        },
      }));
      setNodes(updatedNodes);
      setEdges(JSON.parse(savedEdges));
      alert('読み込みました');
    } else {
      alert('保存されたデータがありません');
    }
  };

  return (
    <div className="w-full h-screen flex flex-col bg-background">
      <Toolbar
        onAddTable={addTable}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onFitView={handleFitView}
        onExport={handleExport}
        onImport={handleImport}
        onSave={handleSave}
        onLoad={handleLoad}
      />

      <div className="flex-1 flex w-full h-full">
        <TableListSidebar
          tables={tables}
          selectedTableId={selectedTable?.id || null}
          onTableSelect={setSelectedTable}
        />
        <div className="flex-1 w-full h-full" ref={reactFlowWrapper}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={onInit}
            nodeTypes={nodeTypes}
            fitView
            className="bg-background w-full h-full"
          >
            <Background color="#374151" gap={16} />
            <Controls />
          </ReactFlow>
        </div>

        {selectedTable && (
          <Sidebar
            selectedTable={selectedTable}
            onSave={updateTable}
            onClose={() => setSelectedTable(null)}
          />
        )}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ReactFlowProvider>
      <FlowCanvas />
    </ReactFlowProvider>
  );
}