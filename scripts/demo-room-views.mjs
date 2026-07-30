/**
 * 只读：登录后查看实时房态 / 远期房态截图，不做业务操作。
 */
import { chromium } from "playwright-core";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER || "13316005966";
const pass = process.env.DEMO_PASS || "meizhu365";
const outDir = path.join(process.cwd(), "public", "images");

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function shot(name) {
  const p = path.join(outDir, name);
  await page.screenshot({ path: p, fullPage: false });
  console.log("OK", name, page.url(), await page.title());
}

await page.goto("https://pms.qingyingbao.com/login/index", {
  waitUntil: "domcontentloaded",
  timeout: 90000,
});
await page.waitForTimeout(1200);
await page.locator('input[name="username"]').fill(user);
await page.locator('input[type="password"]').fill(pass);
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(4000);

// 选班次仅进入界面
const morning = page.locator("text=早班").first();
if (await morning.count()) {
  await morning.click().catch(() => {});
  await page.waitForTimeout(300);
}
const ok = page.locator('button:has-text("确定")').first();
if ((await ok.count()) && (await ok.isVisible().catch(() => false))) {
  await ok.click().catch(() => {});
  await page.waitForTimeout(2500);
}

// 实时房态
await page.goto("https://pms.qingyingbao.com/room-status/real-time", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(5000);
// 若再出班次
if (await page.locator("text=请选择班次").isVisible().catch(() => false)) {
  await page.locator("text=早班").first().click().catch(() => {});
  await page.locator('button:has-text("确定")').first().click().catch(() => {});
  await page.waitForTimeout(3000);
}
await shot("ref-room-realtime.png");

// 尝试找远期房态路由
const hrefs = await page.evaluate(() =>
  [...document.querySelectorAll("a[href]")]
    .map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.textContent || "").replace(/\s+/g, " ").trim(),
    }))
    .filter((x) => /远期|房态|房间明细|价格日历/.test(x.text + x.href))
);
console.log("ROOM_LINKS", JSON.stringify(hrefs, null, 2));

// 点侧栏「远期房态」
await page.evaluate(() => {
  const nodes = [...document.querySelectorAll("a, span, div, li")];
  const el = nodes.find((n) => (n.textContent || "").trim() === "远期房态");
  if (el) el.click();
});
await page.waitForTimeout(4500);
await shot("ref-room-forward.png");
console.log("FORWARD_URL", page.url(), await page.title());

// 房间明细
await page.evaluate(() => {
  const nodes = [...document.querySelectorAll("a, span, div, li")];
  const el = nodes.find((n) => (n.textContent || "").trim() === "房间明细");
  if (el) el.click();
});
await page.waitForTimeout(3500);
await shot("ref-room-detail.png");
console.log("DETAIL_URL", page.url());

// 再回实时并量一下房卡大概尺寸
await page.goto("https://pms.qingyingbao.com/room-status/real-time", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(4000);
const metrics = await page.evaluate(() => {
  // 找彩色房块：常见为带背景色的卡片
  const candidates = [...document.querySelectorAll("div, li, td")]
    .map((el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const bg = cs.backgroundColor;
      return { w: Math.round(r.width), h: Math.round(r.height), bg, t: (el.textContent || "").slice(0, 20) };
    })
    .filter((x) => x.w > 70 && x.w < 220 && x.h > 50 && x.h < 180)
    .filter((x) => x.bg && x.bg !== "rgba(0, 0, 0, 0)" && x.bg !== "rgb(255, 255, 255)");
  // 取众数宽高
  const sample = candidates.slice(0, 30);
  return sample;
});
console.log("CARD_METRICS", JSON.stringify(metrics.slice(0, 15), null, 2));

await browser.close();
console.log("DONE");
