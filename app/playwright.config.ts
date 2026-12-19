import {defineConfig} from '@playwright/test';

export default defineConfig({
    testDir: 'tests/e2e',
    timeout: 120_000,
    workers: process.env.CI ? 1 : 4, // more than 4 crashes pages on a 14 GB laptop
    forbidOnly: !!process.env.CI,
    reporter: 'list',
    use: {
        baseURL: 'http://localhost:4174',
        viewport: {width: 393, height: 852},
        permissions: ['microphone'],
        serviceWorkers: 'block',
    },
    // Chromium runs every test. Firefox and WebKit run the tests that need no fake microphone file (only Chromium
    // can play a file as its microphone) and a whole listen with the microphone replaced in the page
    // (listen-browsers.spec.ts). WebKit needs system libraries this laptop does not have (Ubuntu 26.04), so it runs
    // on GitHub only, or here with WEBKIT=1. Firefox and WebKit need a sound server to run their audio clock:
    // GitHub starts PulseAudio with a silent output (.github/workflows/deploy.yml).
    projects: [
        {name: 'chromium', use: {browserName: 'chromium'}},
        ...(['firefox', ...(process.env.CI || process.env.WEBKIT ? ['webkit'] as const : [])] as const).map(browserName => ({
            name: browserName,
            use: {browserName, permissions: []}, // the microphone is replaced in the page: no permission needed
            testMatch: ['interface.spec.ts', 'reciter-list.spec.ts', 'small-screens.spec.ts', 'listen-browsers.spec.ts'],
        })),
    ],
    // The tests run on the production build
    webServer: {
        command: 'npx vite preview --port 4174 --strictPort',
        url: 'http://localhost:4174',
        reuseExistingServer: !process.env.CI,
    },
});
