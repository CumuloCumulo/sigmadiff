# SigmaDiff

HTML 快照 Diff 比较工具 - 帮助开发者快速发现页面变化的浏览器扩展。

## 功能

- 📸 一键捕获当前页面的完整 HTML 结构
- 🔄 选择两个快照进行并排/统一/源码对比
- 💾 本地存储，数据不上传
- 🎨 清晰的 diff 显示，支持 GitHub 风格差异高亮

## 安装开发

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build
```

## 在 Chrome 中加载

1. 运行 `npm run build` 或 `npm run dev`
2. 打开 Chrome 扩展管理页面 (`chrome://extensions/`)
3. 开启"开发者模式"
4. 点击"加载已解压的扩展程序"
5. 选择 `dist` 目录

## 使用方法

1. 在任意网页上点击扩展图标
2. 点击"捕获当前页"保存快照
3. 捕获多个快照后，点击"打开对比页"
4. 在对比页面选择两个快照进行对比

## 技术栈

- React 18 + TypeScript
- Vite 5
- TailwindCSS
- Dexie.js (IndexedDB)
- jsdiff + diff2html

## License

MIT
