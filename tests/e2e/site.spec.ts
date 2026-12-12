import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

for (const lang of ["en", "fi"] as const) {
  test.describe(`site (${lang})`, () => {
    test.use({ locale: lang === "fi" ? "fi-FI" : "en-US" });

    test("loads without console errors and has no critical/serious axe violations", async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => {
        if (msg.type() === "error") errors.push(msg.text());
      });
      page.on("response", (res) => {
        if (res.status() >= 400) errors.push(`${res.status()} ${res.url()}`);
      });
      page.on("pageerror", (err) => errors.push(err.message));

      // /_vercel/* scripts only exist on Vercel; stub them so the local preview does not 404.
      await page.route("**/_vercel/**", (route) =>
        route.fulfill({ status: 200, contentType: "text/javascript", body: "" }),
      );

      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      for (const id of ["about", "experience", "skills", "projects", "contact"]) {
        await expect(page.locator(`#${id}`)).toBeAttached();
      }
      // Let entrance animations finish so axe sees final colors.
      await page.waitForTimeout(1500);

      const results = await new AxeBuilder({ page }).analyze();
      const bad = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(
        bad.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s)`),
        "axe violations",
      ).toEqual([]);
      expect(errors, "console errors").toEqual([]);
    });
  });
}

test("language toggle changes the page language", async ({ page }) => {
  await page.goto("/");
  const toggle = page.locator(".lang-toggle");
  const before = await page.locator("html").getAttribute("lang");
  await toggle.click();
  await expect(page.locator("html")).not.toHaveAttribute("lang", before ?? "");
});
