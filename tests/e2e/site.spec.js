import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/about",
  "/projects",
  "/services",
  "/gallery",
  "/videos",
  "/blog",
  "/contact",
  "/careers",
  "/privacy-policy",
  "/terms",
  "/construction-company-in-karad",
];

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      sessionStorage.setItem("zep_preloader_seen_v1", "1");
      localStorage.setItem("zep_lang_prompt_dismissed_v1", "1");
    } catch {
      // Embedded PDF viewers have no storage.
    }
  });
});

test("every page loads in English and Marathi", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  for (const prefix of ["", "/en"]) {
    for (const route of ROUTES) {
      await page.goto(`${prefix}${route}`.replace(/(.)\/$/, "$1"));
      await expect(page.locator("h1").first()).toBeVisible();
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        prefix ? "en" : "mr",
      );
    }
  }
  expect(errors).toEqual([]);
});

test("moving between pages updates content, title and scroll position", async ({
  page,
}) => {
  await page.goto("/en/services");
  await page.evaluate(() => window.scrollTo(0, 2500));
  await page.getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page).toHaveURL(/\/privacy-policy$/);
  await expect(page).toHaveTitle(/Privacy Policy/);
  await expect(page.locator("h1")).toHaveText(/Privacy Policy/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await page.goBack();
  await expect(page).toHaveTitle(/Construction Services/);
});

test("language switcher keeps the current page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/about");
  await page
    .getByRole("button", { name: "Switch language to Marathi" })
    .first()
    .click();
  await expect(page).toHaveURL(/:\d+\/about$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "mr");
});

test("project filters live in the address bar", async ({ page }) => {
  await page.goto("/en/projects?status=Ongoing");
  const cards = page.locator('a[href^="/en/projects/project-"]');
  await expect(cards.first()).toBeVisible();
  const filtered = await cards.count();

  await page.goto("/en/projects");
  await expect.poll(() => cards.count()).toBeGreaterThan(filtered);

  await page.getByRole("searchbox").fill("zzznothing");
  await expect(page).toHaveURL(/q=zzznothing/);
  await expect(cards).toHaveCount(0);
});

test("gallery lightbox opens and closes with the keyboard", async ({
  page,
}) => {
  await page.goto("/en/gallery");
  await page.locator("button[data-cursor='view']").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact form validates and opens a prefilled WhatsApp message", async ({
  page,
  context,
}) => {
  await context.route(/wa\.me|whatsapp\.com/, (route) =>
    route.fulfill({ body: "ok" }),
  );
  await page.goto("/en/contact?service=commercial-construction");
  const submit = page.getByRole("button", { name: "Send on WhatsApp" });
  await submit.click();
  await expect(page.getByRole("alert").first()).toBeVisible();

  await page.getByLabel("Full Name").fill("Test Visitor");
  await page.getByLabel("Phone Number").fill("9000000000");
  await page.getByLabel("Email Address").fill("visitor@example.com");
  await page.getByLabel("Project Location").fill("Pune");
  await page
    .getByLabel("Message & Project Outline")
    .fill("Planning a two storey house of 1800 sq ft.");
  await page.getByRole("checkbox").check();

  const popup = context.waitForEvent("page");
  await submit.click();
  await popup;
  const link = page.getByRole("link", { name: "Open WhatsApp" });
  const href = new URL(await link.getAttribute("href"));
  expect(href.pathname).toBe("/917057897434");
  expect(href.searchParams.get("text")).toContain("Full Name: Test Visitor");
  expect(href.searchParams.get("text")).toContain("Commercial Construction");
});

test("mobile menu works and no page scrolls sideways", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  const menu = page.getByRole("dialog", { name: "Site navigation" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();

  for (const width of [360, 768, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/projects", "/contact", "/en"]) {
      await page.goto(route);
      const overflows = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflows, `${route} at ${width}px`).toBe(false);
    }
  }
});

test("unknown addresses show the not-found page", async ({ page }) => {
  await page.goto("/en/does-not-exist");
  await expect(page.locator("h1")).toHaveText(/this path wasn't built/);
});

test("footer credits Abnexa with a working phone link", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.getByRole("link", { name: "Abnexa.in" })).toHaveAttribute(
    "href",
    "https://abnexa.in",
  );
  await expect(
    footer.getByRole("link", { name: "9689030301" }),
  ).toHaveAttribute("href", "tel:+919689030301");
});
