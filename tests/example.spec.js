
const { test, expect } = require('@playwright/test');

test('has the correct page title', async ({ page }) => {
  await page.goto('https://www.google.com');

  await expect(page).toHaveTitle(/Google/);
});
