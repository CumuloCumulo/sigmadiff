/**
 * HTML 预处理工具
 * 用于清理和标准化 HTML 以便更好地进行 diff 比较
 */

export interface ProcessedHtml {
  html: string;
  prettyHtml: string; // 格式化后的 HTML
  metadata: {
    docType: string;
    charset: string;
    viewport: string;
  };
}

/**
 * 提取 HTML 元数据
 */
function extractMetadata(document: Document): ProcessedHtml["metadata"] {
  const docType = document.doctype ? `<!DOCTYPE ${document.doctype.name}>` : "";

  let charset = "";
  const metaCharset = document.querySelector("meta[charset]");
  if (metaCharset) {
    charset = metaCharset.getAttribute("charset") || "";
  } else {
    const metaHttpEquiv = document.querySelector(
      'meta[http-equiv="Content-Type"]',
    );
    if (metaHttpEquiv) {
      const content = metaHttpEquiv.getAttribute("content") || "";
      const match = content.match(/charset=([^;]+)/);
      charset = match ? match[1] : "";
    }
  }

  let viewport = "";
  const metaViewport = document.querySelector('meta[name="viewport"]');
  if (metaViewport) {
    viewport = metaViewport.getAttribute("content") || "";
  }

  return { docType, charset, viewport };
}

/**
 * 生成快照 ID
 */
export function generateSnapshotId(): string {
  return `snapshot_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

/**
 * 格式化 HTML（美化）
 * 将压缩的 HTML 转换为易读的格式
 */
export function prettyPrintHtml(html: string): string {
  let formatted = html;

  // 在 > 后添加换行（但不在注释、DOCTYPE 或自闭合标签后）
  formatted = formatted.replace(/>(?![^<]*<\/)/g, ">\n");

  // 在 < 前添加换行（但不在行首）
  formatted = formatted.replace(/(?<!\n)</g, "\n<");

  // 处理自闭合标签（如 <br/>, <img/>)
  formatted = formatted.replace(/\/>/g, "/>\n");

  // 处理 DOCTYPE
  formatted = formatted.replace(/<!DOCTYPE([^>]*)>/g, "<!DOCTYPE$1>\n");

  // 处理注释
  formatted = formatted.replace(/-->/g, "-->\n");

  // 清理多余空行
  formatted = formatted.replace(/\n\s*\n/g, "\n");

  return formatted.trim();
}

/**
 * 处理 HTML 内容
 * 获取文档的完整 HTML 源码
 */
export function processHtml(): ProcessedHtml {
  const documentClone = document.cloneNode(true) as Document;

  // 移除 script 标签（可选，根据需求决定）
  const scripts = documentClone.querySelectorAll("script");
  scripts.forEach((script) => script.remove());

  // 移除动态注入的内容注释
  const comments = documentClone.createNodeIterator(
    documentClone,
    NodeFilter.SHOW_COMMENT,
    null,
  );
  let comment;
  const commentsToRemove: Comment[] = [];
  while ((comment = comments.nextNode() as Comment)) {
    if (
      comment.nodeValue?.includes("React") ||
      comment.nodeValue?.includes("Next.js") ||
      comment.nodeValue?.includes("webpack")
    ) {
      commentsToRemove.push(comment);
    }
  }
  commentsToRemove.forEach((c) => c.remove());

  const metadata = extractMetadata(documentClone);
  const html =
    metadata.docType + "\n" + documentClone.documentElement.outerHTML;

  // 生成格式化的 HTML
  const prettyHtml = prettyPrintHtml(html);

  return { html, prettyHtml, metadata };
}

/**
 * 计算字符串大小（字节）
 */
export function calculateSize(str: string): number {
  return new Blob([str]).size;
}

/**
 * 格式化时间戳
 */
export function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
