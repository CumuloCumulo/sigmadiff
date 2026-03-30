import { useEffect, useState } from "react";
import SnapshotList from "./SnapshotList";
import type { Snapshot } from "../../shared/types";

function App() {
  const [snapshots, setSnapshots] = useState<Snapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [capturing, setCapturing] = useState(false);

  // 加载快照列表
  const loadSnapshots = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await chrome.runtime.sendMessage({
        action: "getSnapshots",
      });

      if (response.success) {
        setSnapshots(response.snapshots);
      } else {
        setError(response.error || "加载快照失败");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "加载快照失败");
    } finally {
      setLoading(false);
    }
  };

  // 捕获当前页面
  const captureSnapshot = async () => {
    setCapturing(true);
    setError(null);

    try {
      const response = await chrome.runtime.sendMessage({
        action: "captureSnapshot",
      });

      if (response.success) {
        await loadSnapshots();
      } else {
        setError(response.error || "捕获快照失败");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "捕获快照失败");
    } finally {
      setCapturing(false);
    }
  };

  // 删除快照
  const deleteSnapshot = async (id: string) => {
    setError(null);

    try {
      const response = await chrome.runtime.sendMessage({
        action: "deleteSnapshot",
        id,
      });

      if (response.success) {
        await loadSnapshots();
      } else {
        setError(response.error || "删除快照失败");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "删除快照失败");
    }
  };

  // 清空所有快照
  const clearAllSnapshots = async () => {
    if (!confirm("确定要清空所有快照吗？")) {
      return;
    }

    setError(null);

    try {
      const response = await chrome.runtime.sendMessage({
        action: "clearAllSnapshots",
      });

      if (response.success) {
        await loadSnapshots();
      } else {
        setError(response.error || "清空快照失败");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "清空快照失败");
    }
  };

  // 打开对比页面
  const openDiffViewer = () => {
    chrome.tabs.create({ url: "src/viewer/index.html" });
  };

  useEffect(() => {
    loadSnapshots();
  }, []);

  return (
    <div className="w-80 min-h-96 bg-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3">
        <h1 className="text-lg font-bold">SigmaDiff</h1>
        <p className="text-xs text-blue-100">HTML 快照对比工具</p>
      </div>

      {/* Error */}
      {error && (
        <div className="mx-3 mt-3 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 p-3 border-b">
        <button
          onClick={captureSnapshot}
          disabled={capturing}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
        >
          {capturing ? "捕获中..." : "捕获当前页"}
        </button>
        <button
          onClick={openDiffViewer}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded text-sm font-medium transition-colors"
        >
          打开对比页
        </button>
      </div>

      {/* Snapshot List */}
      <div className="p-3">
        <div className="flex justify-between items-center mb-2">
          <h2 className="text-sm font-semibold text-gray-700">
            快照列表 ({snapshots.length})
          </h2>
          {snapshots.length > 0 && (
            <button
              onClick={clearAllSnapshots}
              className="text-xs text-red-600 hover:text-red-700"
            >
              清空
            </button>
          )}
        </div>

        {loading ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            加载中...
          </div>
        ) : snapshots.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            点击"捕获当前页"保存第一个快照
          </div>
        ) : (
          <SnapshotList snapshots={snapshots} onDelete={deleteSnapshot} />
        )}
      </div>
    </div>
  );
}

export default App;
