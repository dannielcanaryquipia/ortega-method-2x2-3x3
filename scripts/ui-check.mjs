// Browser smoke test: loads the running dev/preview server and exercises the
// new Corners First routes. Fails on any console error.
// Usage: npm run dev, then: npm run verify:ui [-- baseURL]   (default http://localhost:5173)
import { launchBrowser } from "./lib/browser.mjs";

const base = process.argv[2] || "http://localhost:5173";
const browser = await launchBrowser();
const page = await browser.newPage();
const errors = [];
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
page.on("pageerror", (e) => errors.push("pageerror: " + e.message));

const assert = (cond, msg) => { if (!cond) { console.error("FAIL:", msg); fails++; } else { console.log("ok:", msg); } };
let fails = 0;

// Home
await page.goto(`${base}/#/`, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);
assert((await page.getByText("Solve corners first").count()) > 0, "home heading");

// Notation page
await page.goto(`${base}/#/notation`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
const tabs = await page.locator(".ntabs button").allInnerTexts();
assert(tabs.length > 0, "notation has tabs");

// Ortega OLL: 7 cases
await page.goto(`${base}/#/ortega/oll`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator(".card").count()) === 7, `ortega oll has 7 cases (got ${await page.locator(".card").count()})`);

// Ortega PBL: 5 cases
await page.goto(`${base}/#/ortega/pbl`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator(".card").count()) === 5, `ortega pbl has 5 cases (got ${await page.locator(".card").count()})`);

// Case page
await page.goto(`${base}/#/case/ortega-oll-sune`, { waitUntil: "networkidle" });
await page.waitForTimeout(400);
assert((await page.locator(".player__stage").count()) === 1, "case page has a 3D player");

// Lesson route
await page.goto(`${base}/#/ortega/first-face`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1").count()) > 0, "lesson route renders");

// Corners-first phase 2: 3D insert explorer
await page.goto(`${base}/#/cf/ud-edges`, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
assert((await page.locator("h2", { hasText: "Last-edge inserts" }).count()) === 1, "insert explorer renders");
await page.getByRole("button", { name: "Yellow slot (right)" }).click();
await page.getByRole("button", { name: "UB · back" }).click();
await page.waitForTimeout(300);
assert((await page.getByText("M2 U M U2 M U", { exact: true }).count()) === 1, "insert explorer switches case");

for (const [route, heading] of [["/cf/eo", "Flipped middle edges"], ["/cf/middle", "Middle-slice patterns"]]) {
  await page.goto(`${base}/#${route}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  assert((await page.locator("h2", { hasText: heading }).count()) === 1, `${route} explorer renders`);
}

// Solve page: 2x2 paint editor → scramble → solve → optimal view
await page.goto(`${base}/#/solve`, { waitUntil: "networkidle" });
await page.getByRole("button", { name: "2x2 · Ortega" }).click();
assert((await page.locator(".net--222 .net-cell").count()) === 24, "solve page shows a paintable 2x2 net");
await page.getByRole("button", { name: "Scramble" }).click();
await page.locator(".scramble-line code").waitFor({ timeout: 30000 });
await page.getByRole("button", { name: "Solve", exact: true }).click();
await page.locator(".solve__summary").waitFor({ timeout: 60000 });
assert((await page.getByRole("button", { name: /^Optimal/ }).count()) === 1, "solve page solves a 2x2");
assert((await page.locator(".net--222 .net-cell").count()) === 24, "solve page paints the scrambled 2x2");

// Painting an impossible cube is refused with a plain message, not a crash
await page.getByRole("button", { name: "Reset", exact: true }).click();
await page.getByRole("button", { name: "Red" }).click();
const uFace = page.locator(".net--222 .net-face--U .net-cell");
for (let i = 0; i < 4; i++) await uFace.nth(i).click();
await page.getByRole("button", { name: "Solve", exact: true }).click();
await page.locator(".note--warn").waitFor({ timeout: 15000 });
assert((await page.locator(".solve__summary").count()) === 0, "solve page refuses an impossible painted cube");

// My method + practice plan routes
await page.goto(`${base}/#/cf/about`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1", { hasText: "My method" }).count()) === 1, "my method route renders");
await page.goto(`${base}/#/practice/plan`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1", { hasText: "Practice plan" }).count()) === 1, "practice plan route renders");

// Trainer route
await page.goto(`${base}/#/trainer`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1").count()) > 0, "trainer route renders");

// Timer route
await page.goto(`${base}/#/timer`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1, .timer").count()) > 0, "timer route renders");

// Settings route
await page.goto(`${base}/#/settings`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("h1, main").count()) > 0, "settings route renders");

// Search route
await page.goto(`${base}/#/search`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
assert((await page.locator("main").count()) > 0, "search route renders");

// Sidebar drawer at 375px
await page.setViewportSize({ width: 375, height: 667 });
await page.goto(`${base}/#/`, { waitUntil: "networkidle" });
await page.waitForTimeout(300);
await page.getByRole("button", { name: "Open menu" }).click();
await page.waitForTimeout(200);
assert((await page.locator("#sidebar.side--open").count()) === 1, "sidebar drawer opens at 375px");
await page.setViewportSize({ width: 1280, height: 800 });

assert(errors.length === 0, "no console errors" + (errors.length ? ": " + errors.join("; ") : ""));
await browser.close();
console.log(fails ? `\n${fails} check(s) failed` : "\nAll UI checks passed");
process.exit(fails ? 1 : 0);