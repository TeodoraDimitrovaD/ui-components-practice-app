import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://playground.bondaracademy.com/');
    await page.getByText('Tables & Data', { exact: true }).click();
    await page.getByText('Smart Table', { exact: true }).click();
});
