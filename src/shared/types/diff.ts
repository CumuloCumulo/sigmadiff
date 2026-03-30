import type { Snapshot } from './snapshot';

/**
 * Diff 变更类型
 */
export enum DiffChangeType {
  ADDED = 'added',
  REMOVED = 'removed',
  MODIFIED = 'modified',
  UNCHANGED = 'unchanged',
}

/**
 * 单个 Diff 变更
 */
export interface DiffChange {
  type: DiffChangeType;
  oldText?: string;
  newText?: string;
  oldLine?: number;
  newLine?: number;
}

/**
 * Diff 变更统计
 */
export interface DiffStats {
  added: number;
  removed: number;
  modified: number;
  unchanged: number;
}

/**
 * Diff 结果
 */
export interface DiffResult {
  snapshotA: Snapshot;
  snapshotB: Snapshot;
  stats: DiffStats;
  htmlDiff: string;
  textDiff: DiffChange[];
}

/**
 * Diff 视图模式
 */
export enum DiffViewMode {
  SIDE_BY_SIDE = 'sideBySide',
  UNIFIED = 'unified',
  SOURCE = 'source',
}
