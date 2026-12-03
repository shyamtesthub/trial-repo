import {test,expect} from '@playwright/test'
import { defineConfig } from '@playwright/test';

export default defineConfig({
  webServer: {
    command: 'npx serve site -l 3000',
    url: 'http://localhost:3000',
    reuseExistingServer: true,
  },
  use: { baseURL: 'http://localhost:3000' },
});


test('login', async ({ page }) => {
  await page.goto('/#/login');
  await page.getByTestId('username').fill('testuser');
  await page.getByTestId('password').fill('Test@1234');
  await page.getByTestId('login-btn').click();
  await expect(page.getByTestId('welcome')).toContainText('Test User');
});


