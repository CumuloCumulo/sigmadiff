import {
  processHtml,
  calculateSize,
  generateSnapshotId,
  formatTimestamp,
} from "../../shared/utils/html-processor";

/**
 * 捕获当前页面的 HTML
 */
export function capturePageHtml() {
  const { html, prettyHtml, metadata } = processHtml();
  const size = calculateSize(html);

  return {
    id: generateSnapshotId(),
    url: window.location.href,
    title: document.title,
    html,
    prettyHtml,
    timestamp: Date.now(),
    size,
    metadata,
  };
}

/**
 * 格式化快照信息用于显示
 */
export function formatSnapshotForDisplay(
  snapshot: ReturnType<typeof capturePageHtml>,
) {
  return {
    ...snapshot,
    formattedTime: formatTimestamp(snapshot.timestamp),
    formattedSize: formatSize(snapshot.size),
  };
}

/**
 * 格式化文件大小
 */
function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
