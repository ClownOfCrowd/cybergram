import { expect, test, type Page } from "@playwright/test";

async function dismissOnboardingIfPresent(page: Page) {
  const onboarding = page.getByTestId("onboarding-guide");
  if (await onboarding.isVisible()) {
    const skipButton = page.getByRole("button", { name: "Пропустить" });
    await skipButton.click();
  }
}

test("desktop: minimap and window hotspots are available", async ({ page, browserName, isMobile }) => {
  test.skip(browserName !== "chromium" || isMobile, "Desktop chromium scenario only");

  await page.goto("/");
  await dismissOnboardingIfPresent(page);

  await expect(page.getByTestId("scene-minimap")).toBeVisible();
  await expect(page.getByRole("button", { name: "Web Development" })).toBeVisible();
});

test("mobile: minimap and window hotspots are available", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile scenario only");

  await page.goto("/");
  await dismissOnboardingIfPresent(page);

  await expect(page.getByTestId("scene-minimap")).toBeVisible();
  await expect(page.getByRole("button", { name: "Web Development" })).toBeVisible();
});

test("onboarding stays hidden when preference is stored", async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem("cybergram:onboarding:v2", "1");
  });

  await page.goto("/");
  await expect(page.getByTestId("onboarding-guide")).toBeHidden();
});
