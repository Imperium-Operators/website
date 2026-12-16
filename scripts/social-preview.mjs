import { mkdir, readFile } from "node:fs/promises";
import { chromium } from "playwright";

const [artwork, font] = await Promise.all([
  readFile("assets/decision-space.webp"),
  readFile("node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2"),
]);

const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || undefined });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><style>
    @font-face{font-family:Inter;src:url(data:font/woff2;base64,${font.toString("base64")});font-weight:100 900}
    body{margin:0;padding:29px 54px;background:#faf8f2;color:#24211d}
    header{padding-bottom:12px;border-bottom:1px solid #ded7cb;font:660 29px Inter,Arial,sans-serif;letter-spacing:-1.7px}
    main{text-align:center;margin-top:33px}
    p{font:600 13px Inter,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;color:#8a4035;margin:0}
    h1{font:660 72px/.93 Inter,Arial,sans-serif;letter-spacing:-5px;margin:13px 0 22px}
    h1 span{display:block;margin-top:4px;font:400 .99em/.98 Georgia,serif;letter-spacing:-5px;color:#8a4035}
    img{display:block;width:100%;height:299px;object-fit:cover;border-radius:13px}
  </style><header>Imperium</header><main><p>Personal intelligence</p>
  <h1>Intelligence for <span>complex work.</span></h1>
  <img src="data:image/webp;base64,${artwork.toString("base64")}" alt=""></main></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.locator("img").evaluate((image) => image.decode());
  await mkdir("public", { recursive: true });
  await page.screenshot({ path: "public/social-preview.png" });
} finally {
  await browser.close();
}
