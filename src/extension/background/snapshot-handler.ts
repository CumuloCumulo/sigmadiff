import type { Snapshot } from "../../shared/types";
import { storageService } from "./storage";

/**
 * 快照处理器
 */
export class SnapshotHandler {
  /**
   * 从 content script 获取页面 HTML
   */
  static async captureFromTab(tabId: number): Promise<Snapshot> {
    return new Promise((resolve, reject) => {
      chrome.tabs.sendMessage(tabId, { action: "captureHtml" }, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
          return;
        }

        if (response?.success) {
          resolve(response.snapshot);
        } else {
          reject(new Error(response?.error || "Failed to capture HTML"));
        }
      });
    });
  }

  /**
   * 保存快照
   */
  static async saveSnapshot(snapshot: Snapshot): Promise<void> {
    await storageService.saveSnapshot(snapshot);
  }

  /**
   * 捕获并保存当前标签页
   */
  static async captureAndSave(tabId: number): Promise<Snapshot> {
    const snapshot = await this.captureFromTab(tabId);
    await this.saveSnapshot(snapshot);
    return snapshot;
  }

  /**
   * 获取所有快照
   */
  static async getAllSnapshots(): Promise<Snapshot[]> {
    return await storageService.getAllSnapshots();
  }

  /**
   * 删除快照
   */
  static async deleteSnapshot(id: string): Promise<void> {
    await storageService.deleteSnapshot(id);
  }

  /**
   * 清空所有快照
   */
  static async clearAll(): Promise<void> {
    await storageService.clearAllSnapshots();
  }
}
