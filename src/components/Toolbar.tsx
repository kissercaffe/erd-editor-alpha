import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Plus,
  Download,
  Upload,
  ZoomIn,
  ZoomOut,
  Maximize,
  Save,
  FolderOpen,
  Minus,
  X,
  Square,
  Minimize2,
} from 'lucide-react';

interface ToolbarProps {
  onAddTable: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
  onExport: () => void;
  onImport: () => void;
  onSave: () => void;
  onLoad: () => void;
}

export function Toolbar({
  onAddTable,
  onZoomIn,
  onZoomOut,
  onFitView,
  onExport,
  onImport,
  onSave,
  onLoad,
}: ToolbarProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    // Get initial fullscreen state
    window.windowControls?.isFullscreen().then(setIsFullscreen);

    // Listen for fullscreen state changes
    if (window.windowControls) {
      window.windowControls.onFullscreenChange(setIsFullscreen);
    }
  }, []);

  return (
    <div 
      className="h-12 bg-secondary border-b border-border px-4 flex items-center gap-2 relative"
      style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
    >
      {/* ファイル操作 */}
      <div 
        className="flex items-center gap-1 border-r border-border pr-2"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <Button variant="ghost" size="sm" onClick={onSave}>
          <Save size={16} className="mr-1" />
          保存
        </Button>
        <Button variant="ghost" size="sm" onClick={onLoad}>
          <FolderOpen size={16} className="mr-1" />
          開く
        </Button>
      </div>

      {/* 編集操作 */}
      <div 
        className="flex items-center gap-1 border-r border-border pr-2"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <Button variant="ghost" size="sm" onClick={onAddTable}>
          <Plus size={16} className="mr-1" />
          テーブル追加
        </Button>
      </div>

      {/* ビュー操作 */}
      <div 
        className="flex items-center gap-1 border-r border-border pr-2"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <Button variant="ghost" size="icon" onClick={onZoomIn}>
          <ZoomIn size={16} />
        </Button>
        <Button variant="ghost" size="icon" onClick={onZoomOut}>
          <ZoomOut size={16} />
        </Button>
        <Button variant="ghost" size="icon" onClick={onFitView}>
          <Maximize size={16} />
        </Button>
      </div>

      {/* エクスポート/インポート */}
      <div 
        className="flex items-center gap-1"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <Button variant="ghost" size="sm" onClick={onExport}>
          <Download size={16} className="mr-1" />
          エクスポート
        </Button>
        <Button variant="ghost" size="sm" onClick={onImport}>
          <Upload size={16} className="mr-1" />
          インポート
        </Button>
      </div>

      {/* スペーサー */}
      <div className="flex-1" />

      {/* タイトル */}
      <div className="text-sm font-medium absolute left-1/2 -translate-x-1/2">ER図エディター</div>

      {/* ウィンドウ制御ボタン */}
      <div 
        className="flex items-center gap-0 ml-auto"
        style={{ WebkitAppRegion: 'no-drag' } as React.CSSProperties}
      >
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-none hover:bg-muted"
          onClick={() => window.windowControls?.minimize()}
        >
          <Minus size={14} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-none hover:bg-muted"
          onClick={() => window.windowControls?.toggleFullscreen()}
        >
          {isFullscreen ? (
            <Minimize2 size={12} />
          ) : (
            <Square size={12} />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 rounded-none hover:bg-destructive hover:text-destructive-foreground"
          onClick={() => window.windowControls?.close()}
        >
          <X size={14} />
        </Button>
      </div>
    </div>
  );
}