import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.route("https://challenges.cloudflare.com/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/javascript",
      body: "window.turnstile={render(el,opts){opts.callback('test-token');return 'widget';},reset(){}};",
    });
  });
});

test("shows the practice homepage and legal pages", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: /Clear numbers/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Six services. One office." }),
  ).toBeVisible();
  await expect(page.getByText("01")).toBeVisible();
  await expect(page.getByText("company no. 17587715")).toBeVisible();
  await page.getByRole("link", { name: "Privacy policy" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Privacy policy" }),
  ).toBeVisible();
});

test("opens the mobile menu from the keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
});

test("submits a valid enquiry and blocks an invalid email", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByLabel("Name", { exact: true }).fill("Ada Lovelace");
  await page.getByLabel("Email").fill("not-an-email");
  await page.getByText("Sole trader", { exact: true }).click();
  await page.getByText("N/a", { exact: true }).click();
  await page.getByText("In between", { exact: true }).click();
  await page
    .getByLabel("What are you looking for help with?")
    .fill("Bookkeeping and VAT.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();

  await page.getByLabel("Email").fill("ada@example.co.uk");
  await page
    .getByLabel("Anything else we should know? (optional)")
    .fill("A small print studio in Bedford.");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(
    page.getByRole("heading", { name: "Thanks! We've got your enquiry." }),
  ).toBeVisible();
});
