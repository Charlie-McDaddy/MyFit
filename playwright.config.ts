import { randomUUID } from 'node:crypto';
import { devices, type PlaywrightTestConfig } from '@playwright/test';

process.env.TEST_EMAIL = `test-user-${randomUUID()}@myfit.com`;

const config: PlaywrightTestConfig = {
	webServer: {
		command: 'pnpm build && pnpm preview',
		port: 4173,
		env: { ALLOWED_EMAILS: process.env.TEST_EMAIL },
		reuseExistingServer: false
	},
	testDir: 'tests',
	testMatch: /(.+\.)?(test|spec)\.[jt]s/,
	fullyParallel: true,
	retries: 3,
	globalSetup: './tests/global-setup',
	globalTeardown: './tests/global-teardown',
	workers: 1,
	reporter: process.env.CI ? 'list' : 'html',
	use: {
		baseURL: 'http://localhost:4173',
		trace: 'on-first-retry',
		video: 'retain-on-failure',
		locale: 'en-US'
	},
	timeout: 30000,
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
};

export default config;
