import { useEffect, useState } from "react";
import SnapshotSelector from "./components/SnapshotSelector";
import DiffViewer from "./components/DiffViewer";
import type { Snapshot, DiffResult, DiffViewMode } from "../shared/types";
import { DiffEngine } from "../shared/utils/diff-engine";

function App() {
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [selectedA, setSelectedA] = useState<Snapshot | null>(null);
  const [selectedB, setSelectedB] = useState<Snapshot | null>(null);
  const [diffResult, setDiffResult] = useState<DiffResult | null>(null);
  const [viewMode, setViewMode] = useState<DiffViewMode>(
    "sideBySide" as DiffViewMode,
  );
  const [loading, setLoading] = useState(true);

  // 加载所有快照
  useEffect(() => {
    loadSnapshots();
  }, []);

  // 当选择改变时计算 diff
  useEffect(() => {
    if (selectedA && selectedB) {
      const result = DiffEngine.compare(selectedA, selectedB);
      setDiffResult(result);
    } else {
      setDiffResult(null);
    }
  }, [selectedA, selectedB]);

  const loadSnapshots = async () => {
    setLoading(true);
    try {
      const response = await chrome.runtime.sendMessage({
        action: "getSnapshots",
      });
      if (response.success) {
        setSnapshots(response.snapshots);
      }
    } catch (error) {
      console.error("Failed to load snapshots:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSnapshot = async (id: string) => {
    const response = await chrome.runtime.sendMessage({
      action: "deleteSnapshot",
      id,
    });
    if (response.success) {
      await loadSnapshots();
      if (selectedA?.id === id) setSelectedA(null);
      if (selectedB?.id === id) setSelectedB(null);
    }
  };

  const handleClearAll = async () => {
    if (!confirm("确定要清空所有快照吗？")) return;

    const response = await chrome.runtime.sendMessage({
      action: "clearAllSnapshots",
    });
    if (response.success) {
      await loadSnapshots();
      setSelectedA(null);
      setSelectedB(null);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">SigmaDiff</h1>
            <p className="text-sm text-gray-500">HTML 快照对比工具</p>
          </div>
          {diffResult && (
            <div className="flex gap-4 text-sm">
              <span className="text-green-600">
                +{diffResult.stats.added} 行
              </span>
              <span className="text-red-600">
                -{diffResult.stats.removed} 行
              </span>
              <span className="text-gray-500">
                {diffResult.stats.unchanged} 行未变
              </span>
            </div>
          )}
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-96 bg-white border-r flex flex-col">
          <SnapshotSelector
            snapshots={snapshots}
            selectedA={selectedA}
            selectedB={selectedB}
            onSelectA={setSelectedA}
            onSelectB={setSelectedB}
            onDelete={handleDeleteSnapshot}
            onClearAll={handleClearAll}
            loading={loading}
          />
        </aside>

        {/* Main */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {diffResult ? (
            <DiffViewer
              diffResult={diffResult}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <svg
                  className="w-16 h-16 mx-auto mb-4 opacity-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="text-lg">请选择两个快照进行对比</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
