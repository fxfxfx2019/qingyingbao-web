import { chromium } from "playwright-core";
import fs from "fs";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.join(process.cwd(), "public", "images");
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await page.goto("https://pms.qingyingbao.com/login/index", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(1500);
await page.locator('input[name="username"]').fill("13316005961");
await page.locator('input[type="password"]').fill("meizhu365");
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(4000);

// close possible shift modal
const confirm = page.locator('button:has-text("确 定"), button:has-text("确定")').first();
if ((await confirm.count()) > 0) {
  try {
    await confirm.click({ timeout: 2000 });
    await page.waitForTimeout(1500);
  } catch {}
}

await page.screenshot({
  path: path.join(outDir, "demo-home.png"),
  fullPage: false,
});
console.log("home", page.url());

// go room status
const roomNav = page.locator('text=房态').first();
if ((await roomNav.count()) > 0) {
  await roomNav.click();
  await page.waitForTimeout(3500);
  await page.screenshot({
    path: path.join(outDir, "demo-room.png"),
    fullPage: false,
  });
  console.log("room", page.url(), await page.title());
}

// orders
const orderNav = page.locator('text=订单').first();
if ((await orderNav.count()) > 0) {
  await orderNav.click();
  await page.waitForTimeout(3000);
  await page.screenshot({
    path: path.join(outDir, "demo-order.png"),
    fullPage: false,
  });
  console.log("order", page.url());
}

await browser.close();
console.log("DONE");
