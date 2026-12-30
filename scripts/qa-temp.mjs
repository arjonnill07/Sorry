import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const outDir = "screenshots";
mkdirSync(outDir, { recursive: true });

const targets = [
  { name: "dev", url: "http://127.0.0.1:8080/" },
  { name: "built", url: "http://127.0.0.1:8081/" },
];
const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

const browser = await chromium.launch({
  headless: true,
  executablePath:
    "C:\\Users\\NBL\\AppData\\Local\\ms-playwright\\chromium-1259\\chrome-win64\\chrome.exe",
  args: ["--no-sandbox"],
});
const results = [];

for (const target of targets) {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport });
    const errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(`console: ${message.text()}`);
    });
    page.on("pageerror", (error) => errors.push(`page: ${error.message}`));
    page.on("requestfailed", (request) =>
      errors.push(`request: ${request.url()} ${request.failure()?.errorText ?? ""}`),
    );

    await page.goto(target.url, { waitUntil: "networkidle" });
    await page.screenshot({
      path: `${outDir}/qa-${target.name}-${viewport.name}-open.png`,
      fullPage: true,
    });
    await page.getByRole("button", { name: "শোনো" }).click();
    await page.waitForSelector("article");
    await page.waitForTimeout(800);
    await page.screenshot({
      path: `${outDir}/qa-${target.name}-${viewport.name}-letter.png`,
      fullPage: true,
    });

    results.push({
      target: target.name,
      viewport: viewport.name,
      openingText: await page.locator("body").innerText(),
      articleVisible: await page.locator("article").isVisible(),
      errors,
    });
    await page.close();
  }
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
