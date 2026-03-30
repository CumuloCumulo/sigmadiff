import React from "react";
import type { DiffResult, DiffViewMode } from "../../shared/types";
import { DiffEngine } from "../../shared/utils/diff-engine";

interface DiffViewerProps {
  diffResult: DiffResult;
  viewMode: DiffViewMode;
  onViewModeChange: (mode: DiffViewMode) => void;
}

function DiffViewer({
  diffResult,
  viewMode,
  onViewModeChange,
}: DiffViewerProps) {
  const [htmlDiff, setHtmlDiff] = React.useState("");

  React.useEffect(() => {
    if (viewMode === "sideBySide") {
      // 兼容旧快照（没有 prettyHtml 字段）
      const htmlA =
        diffResult.snapshotA.prettyHtml || diffResult.snapshotA.html;
      const htmlB =
        diffResult.snapshotB.prettyHtml || diffResult.snapshotB.html;
      const result = DiffEngine.generateSideBySideHtml(htmlA, htmlB);
      setHtmlDiff(result);
    } else if (viewMode === "unified") {
      setHtmlDiff(diffResult.htmlDiff);
    } else {
      // Source view
      setHtmlDiff("");
    }
  }, [diffResult, viewMode]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="bg-white border-b px-4 py-3 flex justify-between items-center">
        <div className="flex gap-2">
          <ViewModeButton
            mode="sideBySide"
            currentMode={viewMode}
            onClick={() => onViewModeChange("sideBySide" as DiffViewMode)}
            label="并排对比"
          />
          <ViewModeButton
            mode="unified"
            currentMode={viewMode}
            onClick={() => onViewModeChange("unified" as DiffViewMode)}
            label="统一对比"
          />
          <ViewModeButton
            mode="source"
            currentMode={viewMode}
            onClick={() => onViewModeChange("source" as DiffViewMode)}
            label="源码"
          />
        </div>

        <div className="flex gap-4 text-sm text-gray-500">
          <div>
            <span className="text-blue-600 font-medium">A:</span>
            <span className="ml-1">
              {new Date(diffResult.snapshotA.timestamp).toLocaleString("zh-CN")}
            </span>
          </div>
          <div>
            <span className="text-green-600 font-medium">B:</span>
            <span className="ml-1">
              {new Date(diffResult.snapshotB.timestamp).toLocaleString("zh-CN")}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-gray-50">
        {viewMode === "source" ? (
          <SourceView diffResult={diffResult} />
        ) : (
          <div className="p-4" dangerouslySetInnerHTML={{ __html: htmlDiff }} />
        )}
      </div>
    </div>
  );
}

interface ViewModeButtonProps {
  mode: string;
  currentMode: DiffViewMode;
  onClick: () => void;
  label: string;
}

function ViewModeButton({
  mode,
  currentMode,
  onClick,
  label,
}: ViewModeButtonProps) {
  const isActive = currentMode === mode;

  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 text-sm rounded transition-colors ${
        isActive
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );
}

function SourceView({ diffResult }: { diffResult: DiffResult }) {
  const [activeTab, setActiveTab] = React.useState<"a" | "b">("a");

  return (
    <div className="flex h-full">
      <div className="flex-1 flex flex-col border-r">
        <div
          className={`px-4 py-2 text-sm font-medium cursor-pointer ${
            activeTab === "a"
              ? "bg-blue-50 text-blue-700"
              : "bg-gray-50 text-gray-500"
          }`}
          onClick={() => setActiveTab("a")}
        >
          快照 A ({diffResult.snapshotA.title})
        </div>
        <div
          className={`px-4 py-2 text-sm font-medium cursor-pointer ${
            activeTab === "b"
              ? "bg-blue-50 text-blue-700"
              : "bg-gray-50 text-gray-500"
          }`}
          onClick={() => setActiveTab("b")}
        >
          快照 B ({diffResult.snapshotB.title})
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <pre className="p-4 text-sm font-mono bg-gray-900 text-gray-100">
          {activeTab === "a"
            ? diffResult.snapshotA.html
            : diffResult.snapshotB.html}
        </pre>
      </div>
    </div>
  );
}

export default DiffViewer;
