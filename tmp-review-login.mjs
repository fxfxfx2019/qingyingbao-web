import { chromium } from "playwright-core";
import fs from "fs";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER || "13316005961";
const pass = process.env.DEMO_PASS || "meizhu365";
const out = path.join(process.cwd(), "tmp-review");
fs.mkdirSync(out, { recursive: true });

async function dismissShift(page) {
  const modal = page.locator("text=请选择班次");
  if ((await modal.count()) > 0) {
    const morning = page.locator("text=早班").first();
    if (await morning.count()) await morning.click().catch(() => {});
    await page.locator('button:has-text("确定")').first().click().catch(() => {});
    await page.waitForTimeout(1500);
  }
}

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("console", (m) => {
  if (m.type() === "error") console.log("CONERR", m.text().slice(0, 240));
});
page.on("pageerror", (e) => console.log("PAGEERR", String(e).slice(0, 240)));

await page.goto("https://pms.qingyingbao.com/login/index", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(2000);
await page.screenshot({ path: path.join(out, "01-login.png") });

await page.locator('input[name="username"]').fill(user);
await page.locator('input[type="password"]').fill(pass);
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(5000);
console.log("URL after login", page.url());
await page.screenshot({ path: path.join(out, "02-after-login.png") });

await dismissShift(page);
await page.screenshot({ path: path.join(out, "03-home.png") });

// Room status
await page.locator("text=房态").first().click().catch(() => {});
await page.waitForTimeout(3000);
await dismissShift(page);
await page.screenshot({ path: path.join(out, "04-room.png") });

// Orders
await page.locator("text=订单").first().click().catch(() => {});
await page.waitForTimeout(3000);
await dismissShift(page);
await page.screenshot({ path: path.join(out, "05-order.png") });

// Report
await page.locator("text=报表").first().click().catch(() => {});
await page.waitForTimeout(3000);
await dismissShift(page);
await page.screenshot({ path: path.join(out, "06-report.png") });

// Sales / more
await page.locator("text=销售").first().click().catch(() => {});
await page.waitForTimeout(2500);
await dismissShift(page);
await page.screenshot({ path: path.join(out, "07-sales.png") });

const body = await page.locator("body").innerText();
fs.writeFileSync(path.join(out, "body.txt"), body.slice(0, 12000));
console.log("---BODY---");
console.log(body.slice(0, 2000));
console.log("DONE");
await browser.close();
