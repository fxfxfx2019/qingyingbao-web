/**
 * 只读查看截图：
 * - 登录后仅选择班次以进入界面（会话上下文，不改业务数据）
 * - 之后只点顶栏/侧栏导航查看，禁止点：入住/退房/保存/确认订单/批量改房态/制卡 等
 */
import { chromium } from "playwright-core";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER;
const pass = process.env.DEMO_PASS;
const outDir = path.join(process.cwd(), "public", "images");

const browser = await chromium.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function shot(name) {
  await page.screenshot({ path: path.join(outDir, name), fullPage: false });
  console.log("OK", name, page.url());
}

await page.goto("https://pms.qingyingbao.com/login/index", {
  waitUntil: "domcontentloaded",
  timeout: 90000,
});
await page.waitForTimeout(1000);
await page.locator('input[name="username"]').fill(user);
await page.locator('input[type="password"]').fill(pass);
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(4000);

// 选择班次：仅进入查看，不操作业务
const morning = page.locator('text=早班').first();
if (await morning.count()) {
  await morning.click().catch(() => {});
  await page.waitForTimeout(400);
}
const ok = page.locator('button:has-text("确定")').first();
if ((await ok.count()) && (await ok.isVisible().catch(() => false))) {
  await ok.click().catch(() => {});
  await page.waitForTimeout(2500);
}
// 若还有遮罩，再试一次关闭
for (let i = 0; i < 2; i++) {
  const again = page.locator('button:has-text("确定")').first();
  if ((await again.count()) && (await again.isVisible().catch(() => false))) {
    await again.click().catch(() => {});
    await page.waitForTimeout(1000);
  }
}

await shot("real-home.png");

// 房态
await page.goto("https://pms.qingyingbao.com/room-status/real-time", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(4500);
await shot("real-room.png");

// 订单列表只看
await page.goto("https://pms.qingyingbao.com/guest/order/list/6", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(4000);
await shot("real-order.png");

// 报表
await page.goto("https://pms.qingyingbao.com/report/income/manage-single", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(3500);
await shot("real-report.png");

// 会员
await page.goto("https://pms.qingyingbao.com/customer/member/member-manage", {
  waitUntil: "domcontentloaded",
  timeout: 60000,
});
await page.waitForTimeout(3500);
await shot("real-member.png");

// 收集菜单 href
const links = await page.evaluate(() => {
  return [...document.querySelectorAll("a[href]")]
    .map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
    }))
    .filter((x) => x.href.startsWith("/"));
});
// 顶栏更多
await page.evaluate(() => {
  const n = [...document.querySelectorAll("a,span,div")].find(
    (el) => (el.textContent || "").trim() === "更多"
  );
  n?.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
  n?.click();
});
await page.waitForTimeout(1200);
const links2 = await page.evaluate(() => {
  return [...document.querySelectorAll("a[href], [data-menu]")]
    .map((a) => ({
      href: a.getAttribute("href") || a.getAttribute("data-menu") || "",
      text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 40),
    }))
    .filter((x) => x.text);
});
const all = [...links, ...links2];
const pick = all.filter((x) =>
  /评论|网评|渠道|直连|AI|智能|营销|抖音|飞猪|美团|收益|房价|库存|OTA|同步|私域|自助/.test(
    x.text + x.href
  )
);
console.log("PICK", JSON.stringify(pick.slice(0, 100), null, 2));

const seen = new Set();
for (const item of pick) {
  const href = item.href;
  if (!href.startsWith("/") || seen.has(href)) continue;
  seen.add(href);
  if (seen.size > 15) break;
  try {
    await page.goto(`https://pms.qingyingbao.com${href}`, {
      waitUntil: "domcontentloaded",
      timeout: 40000,
    });
    await page.waitForTimeout(3200);
    // 若再出班次窗，只确定一次
    const m = page.locator('text=请选择班次').first();
    if (await m.isVisible().catch(() => false)) {
      await page.locator('text=早班').first().click().catch(() => {});
      await page.locator('button:has-text("确定")').first().click().catch(() => {});
      await page.waitForTimeout(2000);
    }
    const safe = (item.text || href)
      .replace(/[^\w\u4e00-\u9fa5-]/g, "")
      .slice(0, 16);
    await shot(`real-${safe || "page"}.png`);
  } catch (e) {
    console.log("skip", href, e.message);
  }
}

await browser.close();
console.log("DONE_VIEW_ONLY");
