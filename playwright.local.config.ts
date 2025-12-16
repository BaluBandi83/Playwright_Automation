import { devices, PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
    projects: [
        {
            name: "chrome",
            use: {
                ...devices["Desktop Chrome"]
            }
        },
        {
            name: "edge",
            use: {
                ...devices["Desktop Edge"]
            }
        }
    ],

    testMatch: ["tests/*.spec.ts"],
    use: {
        baseURL: "https://www.lambdatest.com/selenium-playground",
        headless: false,
        screenshot: "on",
        video: "on",
        trace: "on",
        launchOptions: {
            // slowMo: 1000
        },
    },
    timeout: 40000,
    retries: 1,
    workers: 1,
    fullyParallel: false,
    reporter: "html"
};

export default config;