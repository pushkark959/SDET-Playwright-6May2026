import { expect, test } from '@playwright/test';
import { DashboardPage } from '../../pages/dashboard.page';
import { LoginPage } from '../../pages/login.page';
import { standardUser } from '../../utils/testData';

test.describe('Authentication', () => {
  test('successful login with standard user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login(standardUser.username, standardUser.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(dashboardPage.productsHeading).toBeVisible();
  });
});
