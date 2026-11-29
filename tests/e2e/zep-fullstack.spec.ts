import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1280, height: 800 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
] as const;

test.describe("ZEP Construction Full-Stack E2E", () => {
  test("homepage renders live Laravel data, hero, and all primary routes load cleanly", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    await page.addInitScript(() => {
      window.sessionStorage.setItem("zep_preloader_seen_v1", "1");
    });

    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: /Building spaces/i })
    ).toBeVisible();

    // Verify all images on homepage decoded properly
    const brokenImages = await page.evaluate(() => {
      const imgs = Array.from(document.querySelectorAll("img"));
      return imgs
        .filter((img) => img.complete && img.naturalWidth === 0)
        .map((img) => img.src);
    });
    expect(brokenImages).toEqual([]);

    // Navigate across key routes
    for (const route of [
      "/about",
      "/projects",
      "/services",
      "/gallery",
      "/blog",
      "/contact",
      "/careers",
      "/privacy-policy",
      "/terms",
    ]) {
      const response = await page.goto(route);
      expect(response?.status()).toBeLessThan(400);
      await expect(page.locator("h1").first()).toBeVisible();
    }

    // Technical SEO routes
    const sitemapRes = await page.request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    expect(await sitemapRes.text()).toContain("<urlset");

    const robotsRes = await page.request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain("Sitemap:");

    expect(consoleErrors).toEqual([]);

    // Custom 404 route (intentionally returns HTTP 404)
    const notFoundRes = await page.goto("/non-existent-blueprint-path");
    expect(notFoundRes?.status()).toBe(404);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Looks like this path wasn't built\./i,
      })
    ).toBeVisible();
  });

  test("projects directory filters, URL search params, empty state, reset, and detail page work", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("zep_preloader_seen_v1", "1");
    });

    await page.goto("/projects");
    await expect(page.getByText(/Limestone Courtyard Residence/i)).toBeVisible();

    // Filter by category chip and assert URL search param updates
    await page.getByRole("button", { name: "Private Residential" }).click();
    await expect(page).toHaveURL(/category=Private\+Residential/);

    // Search for non-existent query to verify empty state + reset
    await page.getByLabel("Search").fill("zzznonexistent");
    await expect(
      page.getByText(/No commissions match the selected filter combination/i)
    ).toBeVisible();

    await page.getByRole("button", { name: "Reset All Filters" }).click();
    await expect(page.getByText(/Atrium Commercial Headquarters/i)).toBeVisible();

    // Navigate to project detail page
    await page.goto("/projects/limestone-courtyard-residence");
    await expect(
      page.getByRole("heading", { level: 1, name: /Limestone Courtyard Residence/i })
    ).toBeVisible();
    await expect(page.getByText(/Specifications/i)).toBeVisible();
  });

  test("gallery filters and accessible lightbox keyboard navigation work", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("zep_preloader_seen_v1", "1");
    });

    await page.goto("/gallery");
    await page.getByRole("tab", { name: "Ongoing projects" }).click();
    await expect(page.getByText(/Atrium Commercial Headquarters/i)).toBeVisible();

    await page.getByRole("tab", { name: "All" }).click();

    const firstTrigger = page
      .locator("button[data-cursor='view']")
      .first();
    await firstTrigger.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("contact enquiry form validates invalid input and saves valid submission to Laravel API", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("zep_preloader_seen_v1", "1");
    });

    await page.goto("/contact");

    // Trigger validation errors
    await page.getByRole("button", { name: /Send Inquiry/i }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();

    // Fill valid enquiry
    const uniqueSuffix = Date.now();
    await page.getByLabel("Full Name").fill("Morgan Sterling");
    await page.getByLabel("Phone Number").fill("+1 512 555 0172");
    await page.getByLabel("Email Address").fill(`morgan.${uniqueSuffix}@example.com`);
    await page.getByLabel("Project Location").fill("Austin, TX");
    await page
      .getByLabel("Message & Project Outline")
      .fill(
        `Commissioning a 900 sqm limestone residence (${uniqueSuffix}) starting Q4.`
      );
    await page.getByRole("checkbox").check();

    await page.getByRole("button", { name: /Send Inquiry/i }).click();

    await expect(page.getByRole("status")).toBeVisible({ timeout: 15_000 });
    await expect(page.getByText(/Reference:\s*ZEP-ENQ-/i)).toBeVisible();
  });

  test("mobile menu and zero horizontal overflow across 360px to 1920px viewports", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.sessionStorage.setItem("zep_preloader_seen_v1", "1");
    });

    // Test mobile menu open/close with Escape at 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileDialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(mobileDialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(mobileDialog).toBeHidden();

    for (const vp of VIEWPORTS) {
      await page.setViewportSize(vp);
      for (const path of ["/", "/projects", "/contact"]) {
        await page.goto(path);
        const overflow = await page.evaluate(() => {
          return (
            document.documentElement.scrollWidth >
            document.documentElement.clientWidth
          );
        });
        expect(
          overflow,
          `Horizontal overflow detected on ${path} at ${vp.width}x${vp.height}`
        ).toBe(false);
      }
    }
  });
});
