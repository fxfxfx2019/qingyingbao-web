/**
 * 本地抓取演示站截图用。账号密码从环境变量读取，勿写死提交。
 * DEMO_USER / DEMO_PASS
 */
import { chromium } from "playwright-core";
import fs from "fs";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER;
const pass = process.env.DEMO_PASS;
if (!user || !pass) {
  console.error("Set DEMO_USER and DEMO_PASS env vars");
  process.exit(1);
}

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
await page.locator('input[name="username"]').fill(user);
await page.locator('input[type="password"]').fill(pass);
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(4000);
await page.screenshot({
  path: path.join(outDir, "demo-home.png"),
  fullPage: false,
});
console.log("OK", page.url(), await page.title());
await browser.close();
