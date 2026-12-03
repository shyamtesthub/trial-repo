import { expect, test } from '@playwright/test';
import { OrangeHrmAdminPage } from './pages/orangeHrmAdminPage';
import { OrangeHrmLoginPage } from './pages/orangeHrmLoginPage';

test('Admin page shows System Users and the Add button', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  const loginPage = new OrangeHrmLoginPage(page);
  await loginPage.login('Admin', 'admin123');

  const adminPage = new OrangeHrmAdminPage(page);
  await adminPage.openSystemUsers();

  await expect(adminPage.systemUsersHeading).toBeVisible();
  await expect(adminPage.addButton).toBeVisible();
});
