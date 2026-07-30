import { chromium } from "playwright-core";
import path from "path";

const chrome =
  process.env.CHROME ||
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const outDir = path.join(process.cwd(), "public", "images");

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

// dismiss modal if any
for (const t of ["确定", "确 定", "关闭", "取消"]) {
  const b = page.locator(`button:has-text("${t}")`).first();
  if ((await b.count()) && (await b.isVisible().catch(() => false))) {
    await b.click().catch(() => {});
    await page.waitForTimeout(800);
  }
}

// nav menu items often in top bar anchors
const links = await page.locator("a, span, div").evaluateAll((els) =>
  els
    .filter((el) => {
      const t = (el.textContent || "").trim();
      return ["房态", "订单", "客户", "财务", "报表", "销售"].includes(t);
    })
    .slice(0, 20)
    .map((el) => ({
      tag: el.tagName,
      text: (el.textContent || "").trim(),
      cls: el.className,
    }))
);
console.log("NAV_CANDIDATES", JSON.stringify(links, null, 2));

// try role navigation
const menu = page.getByRole("link", { name: "房态" }).first();
if ((await menu.count()) > 0 && (await menu.isVisible().catch(() => false))) {
  await menu.click();
} else {
  // click via JS on visible text nodes
  await page.evaluate(() => {
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = walk.nextNode())) {
      if (
        n.childNodes.length === 1 &&
        n.textContent?.trim() === "房态" &&
        n.getBoundingClientRect().width > 0
      ) {
        n.click();
        break;
      }
    }
  });
}
await page.waitForTimeout(4000);
await page.screenshot({ path: path.join(outDir, "demo-room.png"), fullPage: false });
console.log("room url", page.url(), await page.title());

await page.evaluate(() => {
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
  let n;
  while ((n = walk.nextNode())) {
    if (
      n.childNodes.length === 1 &&
      n.textContent?.trim() === "订单" &&
      n.getBoundingClientRect().width > 0
    ) {
      n.click();
      break;
    }
  }
});
await page.waitForTimeout(3500);
await page.screenshot({ path: path.join(outDir, "demo-order.png"), fullPage: false });
console.log("order url", page.url(), await page.title());

await browser.close();
console.log("DONE");
