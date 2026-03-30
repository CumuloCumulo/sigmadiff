import { capturePageHtml } from "./html-capture";

console.log("SigmaDiff content script loaded");

/**
 * 监听来自扩展的消息
 */
chrome.runtime.onMessage.addListener((request, _sender, sendResponse) => {
  if (request.action === "captureHtml") {
    try {
      const snapshot = capturePageHtml();
      sendResponse({ success: true, snapshot });
    } catch (error) {
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
      });
    }
    return true; // 保持消息通道开启以支持异步响应
  }

  if (request.action === "getPageInfo") {
    sendResponse({
      success: true,
      info: {
        url: window.location.href,
        title: document.title,
      },
    });
    return true;
  }

  return false;
});
