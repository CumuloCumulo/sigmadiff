import { SnapshotHandler } from "./snapshot-handler";

console.log("SigmaDiff background service worker loaded");

/**
 * 监听扩展图标点击
 */
chrome.action.onClicked.addListener(async (tab) => {
  if (tab.id) {
    try {
      const snapshot = await SnapshotHandler.captureAndSave(tab.id);
      console.log("Snapshot saved:", snapshot.id);

      // 通知用户
      chrome.tabs.sendMessage(tab.id, {
        action: "showNotification",
        message: `快照已保存: ${snapshot.title}`,
      });
    } catch (error) {
      console.error("Failed to capture snapshot:", error);
    }
  }
});

/**
 * 监听来自 popup 和 viewer 的消息
 */
chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === "captureSnapshot") {
    handleCaptureSnapshot(sendResponse);
    return true;
  }

  if (request.action === "getSnapshots") {
    handleGetSnapshots(sendResponse);
    return true;
  }

  if (request.action === "deleteSnapshot") {
    handleDeleteSnapshot(request.id, sendResponse);
    return true;
  }

  if (request.action === "clearAllSnapshots") {
    handleClearAllSnapshots(sendResponse);
    return true;
  }

  return false;
});

/**
 * 处理捕获快照请求
 */
async function handleCaptureSnapshot(sendResponse: (response: any) => void) {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });

    if (!tab.id) {
      sendResponse({ success: false, error: "No active tab" });
      return;
    }

    const snapshot = await SnapshotHandler.captureAndSave(tab.id);
    sendResponse({ success: true, snapshot });
  } catch (error) {
    sendResponse({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

/**
 * 处理获取快照列表请求
 */
async function handleGetSnapshots(sendResponse: (response: any) => void) {
  try {
    const snapshots = await SnapshotHandler.getAllSnapshots();
    sendResponse({ success: true, snapshots });
  } catch (error) {
    sendResponse({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

/**
 * 处理删除快照请求
 */
async function handleDeleteSnapshot(
  id: string,
  sendResponse: (response: any) => void,
) {
  try {
    await SnapshotHandler.deleteSnapshot(id);
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}

/**
 * 处理清空所有快照请求
 */
async function handleClearAllSnapshots(sendResponse: (response: any) => void) {
  try {
    await SnapshotHandler.clearAll();
    sendResponse({ success: true });
  } catch (error) {
    sendResponse({
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
