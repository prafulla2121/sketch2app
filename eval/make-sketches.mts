// Renders eval/make-sketches.html to eval/sketches/*.png (run once; PNGs are committed).
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 900, height: 650 } });
await page.goto(pathToFileURL(path.resolve("eval/make-sketches.html")).href);
await page.waitForFunction(() => "drawSketch" in window);
const names = await page.evaluate(() => (window as any).sketchNames as string[]);
for (const name of names) {
  await page.evaluate((n) => (window as any).drawSketch(n), name);
  await page.locator("#c").screenshot({ path: `eval/sketches/${name}.png` });
  console.log("wrote", name);
}
await browser.close();
