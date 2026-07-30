/**
 * 只读截图脚本：只导航打开页面，不点击创建/保存/确认/删除/排房等写操作。
 * 账号从环境变量读取。
 */
import { chromium } from "playwright-core";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const user = process.env.DEMO_USER;
const pass = process.env.DEMO_PASS;
if (!user || !pass) {
  console.error("Need DEMO_USER DEMO_PASS");
  process.exit(1);
}

const outDir = path.join(process.cwd(), "public", "images");
const browser = await chromium.launch({ executablePath: chrome, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

async function login() {
  await page.goto("https://pms.qingyingbao.com/login/index", {
    waitUntil: "domcontentloaded",
    timeout: 90000,
  });
  await page.waitForTimeout(1200);
  await page.locator('input[name="username"]').fill(user);
  await page.locator('input[type="password"]').fill(pass);
  // 登录按钮本身是进入系统，必须点一次
  await page.locator('button:has-text("登录")').first().click();
  await page.waitForTimeout(5000);
  // 若有班次弹窗，点「取消」优先；没有取消再跳过确定（避免误操作营业日）
  const cancel = page.locator('button:has-text("取消")').first();
  if ((await cancel.count()) && (await cancel.isVisible().catch(() => false))) {
    await cancel.click().catch(() => {});
    await page.waitForTimeout(800);
  }
}

/** 只点顶部/侧栏文字菜单进入查看页 */
async function clickMenuText(text) {
  await page.evaluate((t) => {
    const nodes = [...document.querySelectorAll("a, span, div, li")];
    const el = nodes.find((n) => {
      const txt = (n.textContent || "").trim();
      if (txt !== t) return false;
      const r = n.getBoundingClientRect();
      return r.width > 8 && r.height > 8 && r.top < 120; // 优先顶栏
    });
    if (el) el.click();
    else {
      const any = nodes.find((n) => {
        const txt = (n.textContent || "").trim();
        if (txt !== t) return false;
        const r = n.getBoundingClientRect();
        return r.width > 8 && r.height > 8;
      });
      any?.click();
    }
  }, text);
  await page.waitForTimeout(4000);
}

async function shot(name) {
  const file = path.join(outDir, name);
  await page.screenshot({ path: file, fullPage: false });
  console.log("OK", name, page.url(), await page.title());
}

async function tryGoto(url, name) {
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForTimeout(3500);
    await shot(name);
    return true;
  } catch (e) {
    console.log("FAIL", name, e.message);
    return false;
  }
}

await login();
await shot("v2-home.png");

// 房态 — 只看
await clickMenuText("房态");
await page.waitForTimeout(2500);
await shot("v2-room.png");

// 订单 — 只看列表
await clickMenuText("订单");
await page.waitForTimeout(2500);
await shot("v2-order.png");

// 客户
await clickMenuText("客户");
await page.waitForTimeout(2500);
await shot("v2-customer.png");

// 报表
await clickMenuText("报表");
await page.waitForTimeout(2500);
await shot("v2-report.png");

// 销售 / 渠道相关
await clickMenuText("销售");
await page.waitForTimeout(2500);
await shot("v2-sales.png");

// 尝试常见路由（只打开，不操作表单提交）
const candidates = [
  ["/channel", "v2-channel.png"],
  ["/channel/direct", "v2-channel2.png"],
  ["/marketing", "v2-marketing.png"],
  ["/comment", "v2-comment.png"],
  ["/review", "v2-review.png"],
  ["/ai", "v2-ai.png"],
  ["/more", "v2-more.png"],
];

// 先枚举页面上可见菜单文案，找 AI / 评论 / 渠道
const labels = await page.evaluate(() => {
  const set = new Set();
  for (const n of document.querySelectorAll("a, span, div, li, button")) {
    const t = (n.textContent || "").replace(/\s+/g, " ").trim();
    if (t.length >= 2 && t.length <= 12) set.add(t);
  }
  return [...set].filter((t) =>
    /AI|智能|评论|网评|渠道|直连|抖音|美团|营销|收益|会员|私域|房价|库存/.test(t)
  );
});
console.log("MENU_HINTS", JSON.stringify(labels.slice(0, 80)));

for (const label of ["渠道直连", "渠道", "直连", "评论", "网评", "AI", "智能助手", "智能", "营销", "收益"]) {
  if (labels.some((l) => l.includes(label) || l === label)) {
    const hit = labels.find((l) => l.includes(label) || l === label);
    console.log("CLICK_VIEW", hit);
    await clickMenuText(hit);
    await page.waitForTimeout(2000);
    const safe = hit.replace(/[^\w\u4e00-\u9fa5]/g, "").slice(0, 12);
    await shot(`v2-menu-${safe}.png`);
  }
}

// 顶栏「更多」
await clickMenuText("更多");
await page.waitForTimeout(1500);
await shot("v2-more-open.png");
const moreLabels = await page.evaluate(() => {
  const set = new Set();
  for (const n of document.querySelectorAll("a, span, div, li")) {
    const t = (n.textContent || "").replace(/\s+/g, " ").trim();
    if (t.length >= 2 && t.length <= 16) set.add(t);
  }
  return [...set].filter((t) =>
    /AI|智能|评论|网评|渠道|直连|营销|房价牌|自助|抖音|美团|飞猪/.test(t)
  );
});
console.log("MORE_HINTS", JSON.stringify(moreLabels.slice(0, 60)));

for (const hit of moreLabels.slice(0, 8)) {
  try {
    await clickMenuText(hit);
    await page.waitForTimeout(2500);
    const safe = hit.replace(/[^\w\u4e00-\u9fa5]/g, "").slice(0, 12);
    await shot(`v2-more-${safe}.png`);
  } catch {}
}

await browser.close();
console.log("DONE_SAFE");
