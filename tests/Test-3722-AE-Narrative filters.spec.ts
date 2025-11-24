import { test, expect } from '@playwright/test';

test('Sample Playwright test', async ({ page }) => {
  await page.goto('https://www.google.com');
  await expect(page).toHaveTitle(/Google/);
});