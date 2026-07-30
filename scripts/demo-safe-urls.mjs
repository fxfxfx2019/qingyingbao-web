/**
 * 只读：登录后根据页面链接 href 发现路由，只 goto 查看，不点写操作按钮。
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

await page.goto("https://pms.qingyingbao.com/login/index", {
  waitUntil: "domcontentloaded",
  timeout: 90000,
});
await page.waitForTimeout(1000);
await page.locator('input[name="username"]').fill(user);
await page.locator('input[type="password"]').fill(pass);
await page.locator('button:has-text("登录")').first().click();
await page.waitForTimeout(5000);
const cancel = page.locator('button:has-text("取消")').first();
if ((await cancel.count()) && (await cancel.isVisible().catch(() => false))) {
  await cancel.click().catch(() => {});
}

// 收集所有 a[href]
const hrefs = await page.evaluate(() => {
  return [...document.querySelectorAll("a[href]")]
    .map((a) => a.getAttribute("href") || "")
    .filter((h) => h && h.startsWith("/") && !h.includes("logout"))
    .filter((v, i, arr) => arr.indexOf(v) === i);
});
console.log("HREFS_COUNT", hrefs.length);
console.log(
  "HREFS_SAMPLE",
  JSON.stringify(
    hrefs.filter((h) =>
      /channel|comment|review|ai|direct|sell|market|rate|ota|douyin|meituan|pms|room|order|member|finance|report/i.test(
        h
      )
    ),
    null,
    2
  )
);

// 点开「更多」再采一次
await page.evaluate(() => {
  const n = [...document.querySelectorAll("a,span,div")].find(
    (el) => el.textContent?.trim() === "更多"
  );
  n?.click();
});
await page.waitForTimeout(1500);
const hrefs2 = await page.evaluate(() => {
  return [...document.querySelectorAll("a[href]")]
    .map((a) => ({
      href: a.getAttribute("href") || "",
      text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 30),
    }))
    .filter((x) => x.href.startsWith("/"));
});
const interesting = hrefs2.filter((x) =>
  /AI|智能|评论|网评|渠道|直连|营销|抖音|美团|飞猪|房价|库存|收益|会员|自助|私域|OTA|同步/.test(
    x.text + x.href
  )
);
console.log("INTERESTING", JSON.stringify(interesting.slice(0, 80), null, 2));

const want = interesting
  .map((x) => x.href)
  .filter((v, i, a) => a.indexOf(v) === i)
  .slice(0, 12);

for (const href of want) {
  try {
    const url = href.startsWith("http")
      ? href
      : `https://pms.qingyingbao.com${href}`;
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 40000 });
    await page.waitForTimeout(3000);
    const safe = href.replace(/[^\w\u4e00-\u9fa5-]/g, "_").slice(0, 40);
    await page.screenshot({
      path: path.join(outDir, `v2-url-${safe}.png`),
      fullPage: false,
    });
    console.log("SHOT", href, await page.title());
  } catch (e) {
    console.log("SKIP", href, e.message);
  }
}

await browser.close();
console.log("DONE");
