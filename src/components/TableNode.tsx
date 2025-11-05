import { Handle, Position } from 'reactflow';
import { TableNode as TableNodeType } from '@/types/table';
import { Key, Database } from 'lucide-react';

interface TableNodeProps {
  data: {
    table: TableNodeType;
    onEdit: (id: string) => void;
    onDelete: (id: string) => void;
  };
}

export function TableNode({ data }: TableNodeProps) {
  const { table, onEdit } = data;

  return (
    <div className="bg-card border-2 border-border rounded-lg shadow-lg min-w-[200px]">
      <Handle type="target" position={Position.Top} className="!bg-primary" />
      
      {/* テーブルヘッダー */}
      <div 
        className="bg-primary text-primary-foreground px-3 py-2 rounded-t-md flex items-center gap-2 cursor-pointer"
        onClick={() => onEdit(table.id)}
      >
        <Database size={16} />
        <span className="font-semibold text-sm">{table.name}</span>
      </div>

      {/* カラムリスト */}
      <div className="p-2">
        {table.columns.map((column) => (
          <div
            key={column.id}
            className="flex items-center gap-2 px-2 py-1 text-xs hover:bg-accent rounded"
          >
            {column.isPrimaryKey && (
              <Key size={12} className="text-yellow-500" />
            )}
            <span className={column.isPrimaryKey ? 'font-semibold' : ''}>
              {column.name}
            </span>
            <span className="text-muted-foreground ml-auto">
              {column.type}
            </span>
          </div>
        ))}
        {table.columns.length === 0 && (
          <div className="text-xs text-muted-foreground text-center py-2">
            カラムなし
          </div>
        )}
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-primary" />
    </div>
  );
}