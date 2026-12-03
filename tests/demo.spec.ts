import { test, expect, type Page } from "@playwright/test";

async function next(page: Page, times = 1) {
  for (let i = 0; i < times; i++) await page.getByRole("button", { name: "Next", exact: true }).click();
}

test("initial view, local sources, finding navigation and reversible review", async ({ page }) => {
  const external: string[] = [];
  page.on("request", r => { if (!r.url().startsWith("http://127.0.0.1:43871/")) external.push(r.url()); });
  await page.goto("./");
  await expect(page).toHaveTitle("JP Morgan Demo");
  await expect(page.getByRole("tab", { name: "Change impact", exact: true })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("article", { name: "Record CHG-014" })).toBeVisible();
  await expect(page.locator(".field-diff")).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Previous", exact: true })).toBeDisabled();
  await page.getByRole("button", { name: "Inspect DEP-007", exact: true }).click();
  await expect(page.getByRole("article", { name: "Record DEP-007" })).toContainText("APP-103");
  await next(page, 4);
  const before = await page.getByRole("region", { name: "Checks & review" }).innerText();
  await page.getByRole("button", { name: "Inspect finding: APP-102 · Missing migration evidence", exact: true }).click();
  await page.getByRole("button", { name: "TEST-102 · Missing", exact: true }).click();
  await expect(page.getByRole("article", { name: "Record TEST-102" })).toContainText("Evidence unavailable");
  await expect(page.getByRole("article", { name: "Record TEST-102" })).toContainText("No contents supplied");
  await expect(page.getByRole("button", { name: "Inspect TEST-102, evidence unavailable" })).toHaveClass(/linked/);
  await page.getByRole("button", { name: "Previous", exact: true }).click();
  await next(page);
  await expect(page.getByRole("region", { name: "Checks & review" })).toHaveText(before, { useInnerText: true });
  await next(page);
  await expect(page.getByRole("region", { name: "Draft review checklist" })).toContainText("Assign APP-102 owner");
  await page.getByRole("button", { name: "Next: Discuss", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Choose a bounded test." })).toBeVisible();
  await expect(page.getByRole("button", { name: "Next", exact: true })).toBeDisabled();
  expect(external).toEqual([]);
});

test("playback pauses at review; reset, switch, inspection and dialogs cancel old timers", async ({ page }) => {
  await page.clock.install();
  await page.goto("./");
  await page.clock.runFor(10000);
  await expect(page.getByLabel("Step 1 of 7: Sources")).toBeVisible();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  for (let i = 0; i < 5; i++) await page.clock.runFor(2500);
  await expect(page.getByLabel("Step 6 of 7: Human review")).toBeVisible();
  await page.clock.runFor(10000);
  await expect(page.getByLabel("Step 6 of 7: Human review")).toBeVisible();
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.clock.runFor(1000);
  await page.getByRole("tab", { name: "Release evidence", exact: true }).click();
  await page.clock.runFor(6000);
  await expect(page.getByLabel("Step 1 of 7: Sources")).toBeVisible();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.clock.runFor(1000);
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await page.clock.runFor(6000);
  await expect(page.getByLabel("Step 1 of 7: Sources")).toBeVisible();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.getByRole("button", { name: "Inspect EV-CIT-15", exact: true }).click();
  await page.clock.runFor(6000);
  await expect(page.getByLabel("Step 1 of 7: Sources")).toBeVisible();
  await page.getByRole("button", { name: "Play", exact: true }).click();
  await page.getByRole("button", { name: "Let’s discuss", exact: true }).click();
  await page.keyboard.press("Escape");
  await page.clock.runFor(6000);
  await expect(page.getByLabel("Step 1 of 7: Sources")).toBeVisible();
  await expect(page.getByRole("button", { name: "Let’s discuss", exact: true })).toBeFocused();
});

test("release and handoff produce the exact results without network access", async ({ page, context }) => {
  await page.goto("./");
  await context.setOffline(true);
  await page.getByRole("tab", { name: "Release evidence", exact: true }).click();
  await next(page, 3);
  await expect(page.getByText("98% → 92%", { exact: true })).toBeVisible();
  await expect(page.getByText("6-percentage-point decline", { exact: true })).toBeVisible();
  await expect(page.getByText("abstention · Unchanged", { exact: true })).toBeVisible();
  await expect(page.getByText("Review packet incomplete", { exact: true })).toBeVisible();
  await expect(page.getByText("access-boundary · Evidence unavailable", { exact: true })).toBeVisible();
  await next(page, 2);
  await expect(page.getByText("Review packet incomplete", { exact: true })).toBeInViewport();
  await page.getByRole("tab", { name: "Data handoff", exact: true }).click();
  await expect(page.getByText("Exploratory concept", { exact: true })).toBeVisible();
  await next(page, 3);
  await expect(page.getByText("2 rows require review", { exact: true })).toBeVisible();
  await expect(page.getByText("2 passing · 2 require review", { exact: true })).toBeVisible();
  await expect(page.getByText("Row count · 4 / 4 matched", { exact: true })).toBeVisible();
  await expect(page.getByText("Mapping evidence unavailable", { exact: true })).toBeVisible();
  await expect(page.getByText("SYN-303 · Missing currency", { exact: true })).toBeVisible();
  await expect(page.getByText("SYN-304 · Type mismatch: amount_minor must be an integer", { exact: true })).toBeVisible();
  await next(page, 2);
  await expect(page.getByText("2 rows require review", { exact: true })).toBeInViewport();
  await expect(page.getByRole("region", { name: "Draft handoff note" })).toContainText("Team D");
});

test("keyboard tabs, native dialog containment, escape and focus restoration", async ({ page }) => {
  await page.goto("./");
  await page.getByRole("tab", { name: "Change impact", exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Release evidence", exact: true })).toBeFocused();
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Data handoff", exact: true })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("button", { name: "Context & sources", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Context & sources" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText("No live connections", { exact: true })).toBeVisible();
  await expect(dialog.getByRole("link")).toHaveCount(17);
  await page.getByRole("button", { name: "Close dialog" }).focus();
  await page.keyboard.press("Shift+Tab");
  expect(await dialog.evaluate(el => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Context & sources", exact: true })).toBeFocused();
});

test("desktop fits, small screen and 200% equivalent reflow remain usable", async ({ page }) => {
  await page.goto("./");
  const bounds = await page.locator(".frame-shell").boundingBox();
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(768);
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(768);
  for (const width of [683, 375, 320]) {
    await page.setViewportSize({ width, height: width === 683 ? 384 : 812 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const controls = await page.locator(".command-bar").boundingBox();
    const frame = await page.locator(".frame-shell").boundingBox();
    expect(controls!.y + controls!.height).toBeLessThanOrEqual(frame!.y);
    await page.getByRole("button", { name: "Let’s discuss", exact: true }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
  }
});

test("reduced motion disables automatic playback while manual stepping works", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.getByRole("button", { name: "Play", exact: true })).toBeDisabled();
  await next(page);
  await expect(page.getByLabel("Step 2 of 7: Extract")).toBeVisible();
});

test("rendered body text meets AA contrast across stages and dialogs", async ({ page }) => {
  await page.goto("./");
  async function checkContrast() {
    const failures = await page.evaluate(() => {
      const luminance = (color: string) => {
        const values = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(n => {
          const c = n / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
        return values[0] * 0.2126 + values[1] * 0.7152 + values[2] * 0.0722;
      };
      const issues: string[] = [];
      for (const element of document.querySelectorAll<HTMLElement>("body *")) {
        if (!Array.from(element.childNodes).some(n => n.nodeType === Node.TEXT_NODE && n.textContent?.trim())) continue;
        if (element.closest('[aria-hidden="true"], .sr-only, button:disabled, script, style')) continue;
        if (!element.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) continue;
        const modal = document.querySelector("dialog[open]");
        if (modal && !modal.contains(element)) continue;
        const style = getComputedStyle(element);
        let background = "rgb(255, 255, 255)";
        let ancestor: HTMLElement | null = element;
        while (ancestor) {
          const bg = getComputedStyle(ancestor).backgroundColor;
          if (bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") { background = bg; break; }
          ancestor = ancestor.parentElement;
        }
        const [low, high] = [luminance(style.color), luminance(background)].sort((a, b) => a - b);
        const ratio = (high + 0.05) / (low + 0.05);
        const size = parseFloat(style.fontSize);
        const large = size >= 24 || (size >= 18.66 && parseInt(style.fontWeight) >= 700);
        if (ratio < (large ? 3 : 4.5)) issues.push(`${element.className}: ${element.textContent?.slice(0, 50)} (${ratio.toFixed(2)})`);
      }
      return issues;
    });
    expect(failures).toEqual([]);
  }
  for (const workflow of ["Change impact", "Release evidence", "Data handoff"]) {
    await page.getByRole("tab", { name: workflow, exact: true }).click();
    await checkContrast();
    await next(page, 3);
    await checkContrast();
    await page.getByRole("button", { name: /^Inspect finding:/ }).last().click();
    await checkContrast();
  }
  await page.getByRole("button", { name: "Context & sources", exact: true }).click();
  await checkContrast();
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Let’s discuss", exact: true }).click();
  await checkContrast();
});
