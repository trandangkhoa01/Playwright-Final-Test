import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config({ path: 'token.env' });

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,

    reporter: [
        ['html', { outputFolder: './reports/playwright-report' }],
        ['allure-playwright', { resultsDir: './reports/allure-results' }],
    ],

    use: {
        baseURL: 'https://testing.platformforge.dev',
        headless: !!process.env.CI,
        trace: 'on-first-retry',
        extraHTTPHeaders: {
            Authorization: `Bearer ${process.env.API_TOKEN}`,
        },
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
});