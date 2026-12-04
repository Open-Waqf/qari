import {defineConfig} from '@playwright/test';

export default defineConfig({
    testDir: 'tests/e2e',
    timeout: 120_000,
    workers: process.env.CI ? 2 : 4,
    forbidOnly: !!process.env.CI,
    reporter: 'list',
    use: {
        baseURL: 'http://localhost:4174',
        viewport: {width: 393, height: 852},
        permissions: ['microphone'],
        serviceWorkers: 'block',
    },
    // The tests run on the production build
    webServer: {
        command: 'npx vite preview --port 4174 --strictPort',
        url: 'http://localhost:4174',
        reuseExistingServer: !process.env.CI,
    },
});
