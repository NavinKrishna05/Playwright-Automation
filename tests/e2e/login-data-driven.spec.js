
const { test, expect } = require('@playwright/test');
const { loginData } = require('../../test-data/login-data');

for (const data of loginData) {

    test(`Login test - ${data.username} - ${data.expected}`, async ({ page }) => {

        await page.goto('/');

        await page.locator('[data-test="username"]').fill(data.username);

        await page.locator('[data-test="password"]').fill(data.password);

        await page.locator('[data-test="login-button"]').click();

        if (data.expected === 'success') {

            await expect(page).toHaveURL(/inventory.html/);

        } else {

            await expect(page.locator('[data-test="error"]')).toBeVisible();

        }

    });

}
