import type { Snapshot } from "../../shared/types";

interface SnapshotSelectorProps {
  snapshots: Snapshot[];
  selectedA: Snapshot | null;
  selectedB: Snapshot | null;
  onSelectA: (snapshot: Snapshot | null) => void;
  onSelectB: (snapshot: Snapshot | null) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  loading: boolean;
}

function SnapshotSelector({
  snapshots,
  selectedA,
  selectedB,
  onSelectA,
  onSelectB,
  onDelete,
  onClearAll,
  loading,
}: SnapshotSelectorProps) {
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return url;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b">
        <h2 className="font-semibold text-gray-700">快照选择器</h2>
        <p className="text-xs text-gray-500 mt-1">选择两个快照进行对比</p>
      </div>

      {/* Selection Info */}
      <div className="px-4 py-3 bg-blue-50 border-b">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-blue-600 font-medium">A:</span>
          <span className={selectedA ? "text-gray-700" : "text-gray-400"}>
            {selectedA ? `${selectedA.title.slice(0, 20)}...` : "未选择"}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm mt-1">
          <span className="text-green-600 font-medium">B:</span>
          <span className={selectedB ? "text-gray-700" : "text-gray-400"}>
            {selectedB ? `${selectedB.title.slice(0, 20)}...` : "未选择"}
          </span>
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="p-8 text-center text-gray-400 text-sm">加载中...</div>
        ) : snapshots.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">
            暂无快照
            <br />
            <span className="text-xs">使用扩展捕获页面快照</span>
          </div>
        ) : (
          <div className="divide-y">
            {snapshots.map((snapshot) => {
              const isSelectedA = selectedA?.id === snapshot.id;
              const isSelectedB = selectedB?.id === snapshot.id;

              return (
                <div
                  key={snapshot.id}
                  className={`p-3 hover:bg-gray-50 transition-colors ${
                    isSelectedA || isSelectedB ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-gray-800 truncate">
                          {snapshot.title}
                        </h3>
                        {isSelectedA && (
                          <span className="text-xs bg-blue-200 text-blue-800 px-1.5 py-0.5 rounded">
                            A
                          </span>
                        )}
                        {isSelectedB && (
                          <span className="text-xs bg-green-200 text-green-800 px-1.5 py-0.5 rounded">
                            B
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {getDomain(snapshot.url)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatDate(snapshot.timestamp)} ·{" "}
                        {formatSize(snapshot.size)}
                      </p>
                    </div>

                    <div className="flex gap-1">
                      {!isSelectedA && !isSelectedB && (
                        <>
                          <button
                            onClick={() => onSelectA(snapshot)}
                            className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded transition-colors"
                            title="设为 A"
                          >
                            A
                          </button>
                          <button
                            onClick={() => onSelectB(snapshot)}
                            className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded transition-colors"
                            title="设为 B"
                          >
                            B
                          </button>
                        </>
                      )}
                      {isSelectedA && (
                        <button
                          onClick={() => onSelectA(null)}
                          className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded transition-colors"
                          title="取消选择"
                        >
                          ✕
                        </button>
                      )}
                      {isSelectedB && (
                        <button
                          onClick={() => onSelectB(null)}
                          className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded transition-colors"
                          title="取消选择"
                        >
                          ✕
                        </button>
                      )}
                      <button
                        onClick={() => onDelete(snapshot.id)}
                        className="text-xs text-red-500 hover:text-red-700 p-1"
                        title="删除"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      {snapshots.length > 0 && (
        <div className="px-4 py-3 border-t">
          <button
            onClick={onClearAll}
            className="w-full text-sm text-red-600 hover:text-red-700 py-2"
          >
            清空所有快照
          </button>
        </div>
      )}
    </div>
  );
}

export default SnapshotSelector;
