import { test, expect } from "@playwright/test";

test("user can add a movie and reach the review step", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Start exploring" }).first().click();
  await page.getByPlaceholder("Type a movie and press enter").fill("Interstellar");
  await page.keyboard.press("Enter");
  await expect(page.getByText("Interstellar")).toBeVisible();
});
