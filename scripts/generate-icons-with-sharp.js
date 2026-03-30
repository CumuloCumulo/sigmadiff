/**
 * 使用 sharp 生成 PNG 图标
 * 需要先安装: npm install -D sharp
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '../src/extension/icons/icon.svg');
const outputDir = path.join(__dirname, '../src/extension/icons');

const sizes = [16, 48, 128];

async function generateIcons() {
  for (const size of sizes) {
    await sharp(svgPath)
      .resize(size, size)
      .png()
      .toFile(path.join(outputDir, `icon${size}.png`));
    console.log(`Generated icon${size}.png`);
  }
  console.log('All icons generated!');
}

generateIcons().catch(console.error);
