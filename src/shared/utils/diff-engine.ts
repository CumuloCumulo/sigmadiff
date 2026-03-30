import * as Diff from "diff";
import { html } from "diff2html";
import type {
  Snapshot,
  DiffResult,
  DiffStats,
  DiffChange,
  DiffChangeType,
} from "../types";

/**
 * Diff 引擎类
 * 用于计算和格式化 HTML 差异
 */
export class DiffEngine {
  /**
   * 计算两个快照之间的差异
   */
  static compare(snapshotA: Snapshot, snapshotB: Snapshot): DiffResult {
    // 使用格式化后的 HTML 进行 diff 对比（兼容旧快照）
    const htmlA = snapshotA.prettyHtml || snapshotA.html;
    const htmlB = snapshotB.prettyHtml || snapshotB.html;

    // 计算文本差异
    const textDiff = this.calculateTextDiff(htmlA, htmlB);

    // 计算统计信息
    const stats = this.calculateStats(textDiff);

    // 生成 HTML diff（使用格式化后的 HTML）
    const htmlDiff = this.generateHtmlDiff(htmlA, htmlB);

    return {
      snapshotA,
      snapshotB,
      stats,
      htmlDiff,
      textDiff,
    };
  }

  /**
   * 生成 unified diff 格式字符串
   */
  private static generateUnifiedDiff(
    oldText: string,
    newText: string,
    oldFileName: string = "a/snapshot.html",
    newFileName: string = "b/snapshot.html",
  ): string {
    // 使用 diff 库的 createTwoFilesPatch 生成标准 unified diff
    return Diff.createTwoFilesPatch(
      oldFileName,
      newFileName,
      oldText,
      newText,
      undefined,
      undefined,
      { context: 3 },
    );
  }

  /**
   * 计算文本差异
   */
  private static calculateTextDiff(
    oldText: string,
    newText: string,
  ): DiffChange[] {
    const changes: DiffChange[] = [];

    const diff = Diff.diffLines(oldText, newText);

    let oldLine = 1;
    let newLine = 1;

    for (const change of diff) {
      const lines = change.value
        .split("\n")
        .filter((l) => l !== "" || change.value.includes("\n"));

      if (change.added) {
        changes.push({
          type: "added" as DiffChangeType,
          newText: change.value.trim(),
          newLine: newLine,
        });
        newLine += lines.length;
      } else if (change.removed) {
        changes.push({
          type: "removed" as DiffChangeType,
          oldText: change.value.trim(),
          oldLine: oldLine,
        });
        oldLine += lines.length;
      } else {
        changes.push({
          type: "unchanged" as DiffChangeType,
          oldText: change.value.trim(),
          newText: change.value.trim(),
          oldLine: oldLine,
          newLine: newLine,
        });
        oldLine += lines.length;
        newLine += lines.length;
      }
    }

    return changes;
  }

  /**
   * 计算差异统计
   */
  private static calculateStats(changes: DiffChange[]): DiffStats {
    const stats: DiffStats = {
      added: 0,
      removed: 0,
      modified: 0,
      unchanged: 0,
    };

    for (const change of changes) {
      switch (change.type) {
        case "added":
          stats.added++;
          break;
        case "removed":
          stats.removed++;
          break;
        case "modified":
          stats.modified++;
          break;
        case "unchanged":
          stats.unchanged++;
          break;
      }
    }

    return stats;
  }

  /**
   * 生成 HTML 格式的 diff (统一视图)
   */
  private static generateHtmlDiff(oldText: string, newText: string): string {
    const diffStr = this.generateUnifiedDiff(oldText, newText);

    const htmlContent = html(diffStr, {
      drawFileList: false,
      matching: "lines",
      outputFormat: "line-by-line",
    });

    return htmlContent;
  }

  /**
   * 生成并排视图的 HTML diff
   */
  static generateSideBySideHtml(oldText: string, newText: string): string {
    const diffStr = this.generateUnifiedDiff(oldText, newText);

    const htmlContent = html(diffStr, {
      drawFileList: false,
      matching: "lines",
      outputFormat: "side-by-side",
    });

    return htmlContent;
  }
}
