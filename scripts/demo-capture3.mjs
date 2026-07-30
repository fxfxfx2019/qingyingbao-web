import { chromium } from "playwright-core";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER || "13316005961";
const pass = process.env.DEMO_PASS || "meizhu365";
const outDir = path.join(process.cwd(), "public", "images");

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function login() {
  await page.goto("https://pms.qingyingbao.com/login/index", {
    waitUntil: "networkidle",
    timeout: 90000,
  });
  await page.waitForTimeout(1000);
  await page.locator('input[name="username"]').fill(user);
  await page.locator('input[type="password"]').fill(pass);
  await page.locator('button:has-text("登录")').first().click();
  await page.waitForTimeout(5000);
  for (const t of ["确定", "确 定"]) {
    const b = page.locator(`button:has-text("${t}")`).first();
    if ((await b.count()) && (await b.isVisible().catch(() => false))) {
      await b.click().catch(() => {});
      await page.waitForTimeout(1000);
    }
  }
}

async function clickMenu(label) {
  await page.evaluate((text) => {
    const nodes = [...document.querySelectorAll("a.menu-item, a, span, div")];
    const el = nodes.find(
      (n) =>
        n.childNodes.length <= 2 &&
        n.textContent?.trim() === text &&
        n.getBoundingClientRect().width > 10 &&
        n.getBoundingClientRect().height > 10
    );
    if (el) el.click();
  }, label);
  await page.waitForTimeout(4500);
}

async function shot(name) {
  await page.screenshot({
    path: path.join(outDir, name),
    fullPage: false,
  });
  console.log(name, page.url(), await page.title());
}

await login();
await shot("shot-home.png");

await clickMenu("房态");
await page.waitForTimeout(3000);
await shot("shot-room.png");

await clickMenu("订单");
await shot("shot-order.png");

await clickMenu("客户");
await shot("shot-customer.png");

await clickMenu("财务");
await shot("shot-finance.png");

await clickMenu("报表");
await shot("shot-report.png");

await browser.close();
console.log("DONE");
