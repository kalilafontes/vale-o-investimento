import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("calcula a projeção principal sem violações críticas de acessibilidade", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("heading", { name: "Este investimento pode atingir a sua meta?" }).waitFor();
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(2_000);

  await page.locator("#initial-equipment").fill("12000");
  await page.locator("#average-price").fill("200");
  await page.locator("#monthly-quantity").fill("20");
  await page.locator("#variable-cost").fill("80");
  await page.locator("#fixed-expenses").fill("300");
  await page.locator("#maintenance").fill("100");
  await page.locator("#taxes").fill("5");
  await page.locator("#fees").fill("2");
  await page.locator("#desired-payback").fill("24");
  await page.getByRole("button", { name: "Ver se atinge minhas metas" }).dispatchEvent("click");

  await expect(page.getByRole("heading", { name: /aproximadamente 7,0 meses/i })).toBeVisible();
  await expect(page.getByText("140", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("table")).toBeVisible();

  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(accessibility.violations.filter((item) => item.impact === "critical")).toEqual([]);
});
