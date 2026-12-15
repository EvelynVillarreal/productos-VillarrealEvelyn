const { defineConfig, devices, chromium}= require('@playwright/test');

module.exports = defineConfig({
    testDir: './tests',
    timeout: 30000,
    use: {
        baseURL: 'http://127.0.0.1:3000',
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure'
    },
    reporter: [
        ['list'],
        ['html',  {open: 'never'}]
    ],
    projects: [
        {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome']
            }
        },
        {
            name: 'firefox',
            use: {
                ...devices['Desktop Firefox']
            }
        }
    ],
    webServer: {
        command: 'node server.js',
        url: 'http://127.0.0.1:3000',
        reuseExistingServer: true
    }
});