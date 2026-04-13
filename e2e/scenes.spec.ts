import { expect, test } from "@playwright/test";

test("scene sections are present in world host", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByTestId("scene-sky")).toBeVisible();
  await expect(page.getByTestId("scene-buildings")).toBeVisible();
  await expect(page.getByTestId("scene-yard")).toBeVisible();
  await expect(page.getByTestId("scene-basement")).toBeVisible();
  await expect(page.getByTestId("scene-hell")).toBeVisible();
});
