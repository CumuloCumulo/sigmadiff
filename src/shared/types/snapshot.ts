/**
 * 快照元数据
 */
export interface SnapshotMetadata {
  docType: string;
  charset: string;
  viewport: string;
}

/**
 * HTML 快照
 */
export interface Snapshot {
  id: string;
  url: string;
  title: string;
  html: string;
  prettyHtml: string; // 格式化后的 HTML，用于 diff 对比
  timestamp: number;
  size: number;
  metadata: SnapshotMetadata;
}

/**
 * 创建新快照的参数
 */
export interface CreateSnapshotParams {
  url: string;
  title: string;
  html: string;
  prettyHtml: string;
}
