/**
 * 图标生成脚本
 *
 * 此脚本需要 sharp 包来生成 PNG 图标
 * 如果没有 sharp，可以手动将 icon.svg 转换为 PNG
 *
 * 安装 sharp: npm install -D sharp
 */

const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '../src/extension/icons/icon.svg');
const outputDir = path.join(__dirname, '../src/extension/icons');

// 读取 SVG
const svgContent = fs.readFileSync(svgPath, 'utf8');

// 保存 SVG 供参考
fs.writeFileSync(path.join(outputDir, 'icon128.svg'), svgContent);

console.log('SVG 图标已保存');
console.log('请使用以下方式之一生成 PNG 图标:');
console.log('');
console.log('1. 使用在线工具: https://cloudconvert.com/svg-to-png');
console.log('   上传 icon.svg，转换为 16x16, 48x48, 128x128 的 PNG');
console.log('');
console.log('2. 安装 sharp 后运行:');
console.log('   npm install -D sharp');
console.log('   node scripts/generate-icons-with-sharp.js');
console.log('');
console.log('3. 使用 ImageMagick:');
console.log('   convert -background none -resize 16x16 icon.svg icon16.png');
console.log('   convert -background none -resize 48x48 icon.svg icon48.png');
console.log('   convert -background none -resize 128x128 icon.svg icon128.png');
