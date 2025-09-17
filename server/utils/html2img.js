const puppeteer = require("puppeteer");
const path = require("path");
const fs = require("fs");

async function htmlToImage({ word, chinese, example, translation }, filename) {
  const html = `
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { width: 1280px; height: 720px; margin: 0; background: #222; color: #fff; font-family: 'Segoe UI', 'Microsoft JhengHei', Arial, sans-serif; display: flex; flex-direction: column; justify-content: center; align-items: center; }
        .word { font-size: 60px; font-weight: bold; margin-bottom: 12px; }
        .chinese { font-size: 36px; color: #ffd700; margin-bottom: 32px; }
        .example { font-size: 32px; margin-bottom: 16px; }
        .translation { font-size: 28px; color: #aaa; }
      </style>
    </head>
    <body>
      <div class="word">${word}</div>
      <div class="chinese">${chinese}</div>
      <div class="example">${example}</div>
      <div class="translation">${translation}</div>
    </body>
  </html>
  `;
  const browser = await puppeteer.launch({ args: ["--no-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 720 });
  await page.setContent(html, { waitUntil: "networkidle0" });
  const imgPath = path.join(__dirname, "../public", filename);
  await page.screenshot({ path: imgPath });
  await browser.close();
  return imgPath;
}

module.exports = { htmlToImage };
