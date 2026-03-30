import Dexie, { Table } from "dexie";
import type { Snapshot } from "../../shared/types";

/**
 * SigmaDiff 数据库类
 */
export class SigmaDiffDatabase extends Dexie {
  snapshots!: Table<Snapshot>;

  constructor() {
    super("SigmaDiffDB");
    this.version(1).stores({
      snapshots: "id, url, timestamp, title",
    });
  }
}

/**
 * 数据库实例
 */
export const db = new SigmaDiffDatabase();

/**
 * 存储服务
 */
export const storageService = {
  /**
   * 保存快照
   */
  async saveSnapshot(snapshot: Snapshot): Promise<void> {
    await db.snapshots.put(snapshot);
  },

  /**
   * 获取所有快照
   */
  async getAllSnapshots(): Promise<Snapshot[]> {
    return await db.snapshots.orderBy("timestamp").reverse().toArray();
  },

  /**
   * 根据 ID 获取快照
   */
  async getSnapshot(id: string): Promise<Snapshot | undefined> {
    return await db.snapshots.get(id);
  },

  /**
   * 删除快照
   */
  async deleteSnapshot(id: string): Promise<void> {
    await db.snapshots.delete(id);
  },

  /**
   * 清空所有快照
   */
  async clearAllSnapshots(): Promise<void> {
    await db.snapshots.clear();
  },

  /**
   * 根据 URL 搜索快照
   */
  async searchByUrl(url: string): Promise<Snapshot[]> {
    return await db.snapshots.where("url").equals(url).toArray();
  },
};
