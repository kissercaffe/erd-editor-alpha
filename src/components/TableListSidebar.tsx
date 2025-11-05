import { TableNode } from '@/types/table';
import { Database } from 'lucide-react';

interface TableListSidebarProps {
  tables: Map<string, TableNode>;
  selectedTableId: string | null;
  onTableSelect: (table: TableNode) => void;
}

export function TableListSidebar({
  tables,
  selectedTableId,
  onTableSelect,
}: TableListSidebarProps) {
  const tableArray = Array.from(tables.values());

  return (
    <div className="w-64 bg-card border-r border-border h-full flex flex-col">
      {/* ヘッダー */}
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold">テーブル一覧</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {tableArray.length} 件
        </p>
      </div>

      {/* テーブルリスト */}
      <div className="flex-1 overflow-y-auto p-2">
        {tableArray.length === 0 ? (
          <div className="text-sm text-muted-foreground text-center py-8">
            テーブルがありません
          </div>
        ) : (
          <div className="space-y-1">
            {tableArray.map((table) => (
              <button
                key={table.id}
                onClick={() => onTableSelect(table)}
                className={`w-full text-left p-3 rounded-md hover:bg-accent transition-colors flex items-center gap-2 ${
                  selectedTableId === table.id
                    ? 'bg-accent border border-border'
                    : ''
                }`}
              >
                <Database size={16} className="text-primary" />
                <span className="text-sm font-medium flex-1 truncate">
                  {table.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {table.columns.length}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

