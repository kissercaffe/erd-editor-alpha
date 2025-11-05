import { useState, useEffect } from 'react';
import {Button} from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TableNode, TableColumn } from '@/types/table';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { Select } from '@/components/ui/select';

interface SidebarProps {
  selectedTable: TableNode | null;
  onSave: (table: TableNode) => void;
  onClose: () => void;
}

const DATA_TYPES = [
  'VARCHAR',
  'TEXT',
  'INT',
  'BIGINT',
  'FLOAT',
  'DOUBLE',
  'DECIMAL',
  'DATE',
  'DATETIME',
  'TIMESTAMP',
  'BOOLEAN',
  'JSON',
];

export function Sidebar({ selectedTable, onSave, onClose }: SidebarProps) {
  const [tableName, setTableName] = useState(selectedTable?.name || '');
  const [columns, setColumns] = useState<TableColumn[]>(
    selectedTable?.columns || []
  );

  useEffect(() => {
    if (selectedTable) {
      setTableName(selectedTable.name);
      setColumns(selectedTable.columns);
    }
  }, [selectedTable?.id]);

  const addColumn = () => {
    const newColumn: TableColumn = {
      id: `col-${Date.now()}`,
      name: '',
      type: 'VARCHAR',
      isPrimaryKey: false,
      isForeignKey: false,
      isNullable: true,
      isUnique: false,
    };
    setColumns([...columns, newColumn]);
  };

  const updateColumn = (id: string, field: keyof TableColumn, value: any) => {
    setColumns(
      columns.map((col) =>
        col.id === id ? { ...col, [field]: value } : col
      )
    );
  };

  const deleteColumn = (id: string) => {
    setColumns(columns.filter((col) => col.id !== id));
  };

  const handleSave = () => {
    if (selectedTable) {
      onSave({
        ...selectedTable,
        name: tableName,
        columns,
      });
    }
  };

  if (!selectedTable) return null;

  return (
    <div className="w-[640px] bg-card border-l border-border h-full flex flex-col">
      {/* ヘッダー */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="text-lg font-semibold">テーブル編集</h2>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X size={18} />
        </Button>
      </div>

      {/* コンテンツ */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* テーブル名 */}
        <div>
          <label className="text-sm font-medium mb-2 block">テーブル名</label>
          <Input
            value={tableName}
            onChange={(e) => setTableName(e.target.value)}
            placeholder="テーブル名を入力"
          />
        </div>

        {/* カラム一覧 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-sm font-medium">カラム</label>
            <Button size="sm" onClick={addColumn}>
              <Plus size={16} className="mr-1" />
              追加
            </Button>
          </div>

          <div className="space-y-3">
            {columns.map((column) => (
              <div
                key={column.id}
                className="p-3 bg-secondary rounded-md space-y-2"
              >
                <div className="flex items-center gap-2">
                  <Input
                    value={column.name}
                    onChange={(e) =>
                      updateColumn(column.id, 'name', e.target.value)
                    }
                    placeholder="カラム名"
                    className="flex-1"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteColumn(column.id)}
                  >
                    <Trash2 size={16} className="text-destructive" />
                  </Button>
                </div>

                <Select
                  value={column.type}
                  onChange={(e) =>
                    updateColumn(column.id, 'type', e.target.value)
                  }
                >
                  {DATA_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </Select>

                <div className="flex flex-wrap gap-2 text-xs">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={column.isPrimaryKey}
                      onChange={(e) =>
                        updateColumn(column.id, 'isPrimaryKey', e.target.checked)
                      }
                      className="rounded"
                    />
                    <span>主キー</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={column.isNullable}
                      onChange={(e) =>
                        updateColumn(column.id, 'isNullable', e.target.checked)
                      }
                      className="rounded"
                    />
                    <span>NULL許可</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={column.isUnique}
                      onChange={(e) =>
                        updateColumn(column.id, 'isUnique', e.target.checked)
                      }
                      className="rounded"
                    />
                    <span>ユニーク</span>
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* フッター */}
      <div className="p-4 border-t border-border">
        <Button className="w-full" onClick={handleSave}>
          <Save size={16} className="mr-2" />
          保存
        </Button>
      </div>
    </div>
  );
}