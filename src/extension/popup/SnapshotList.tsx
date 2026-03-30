import type { Snapshot } from "../../shared/types";

interface SnapshotListProps {
  snapshots: Snapshot[];
  onDelete: (id: string) => void;
}

function SnapshotList({ snapshots, onDelete }: SnapshotListProps) {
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
    <div className="space-y-2 max-h-64 overflow-y-auto">
      {snapshots.map((snapshot) => (
        <div
          key={snapshot.id}
          className="group bg-gray-50 hover:bg-gray-100 rounded p-2 transition-colors"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-800 truncate">
                {snapshot.title}
              </div>
              <div className="text-xs text-gray-500 truncate">
                {getDomain(snapshot.url)}
              </div>
              <div className="text-xs text-gray-400 mt-1">
                {formatDate(snapshot.timestamp)} · {formatSize(snapshot.size)}
              </div>
            </div>
            <button
              onClick={() => onDelete(snapshot.id)}
              className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 p-1 transition-opacity"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SnapshotList;
