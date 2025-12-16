import { devices, PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
    outputDir: "C:/playwright-output",
    projects: [
        {
            name: "chrome-windows",
            use: {
                ...devices["Desktop Chrome"],
                connectOptions: {
                    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
                        'browserName': 'Chrome',
                        'browserVersion': 'latest',
                        'LT:Options': {
                            'platform': 'Windows 10',
                            'build': 'Playwright LambdaTest Certification',
                            'name': 'Test Scenario - Chrome Windows',
                            'user': process.env.LT_USERNAME || 'BalaSubrahmanyamb',
                            'accessKey': process.env.LT_ACCESS_KEY || 'LT_2iNHxuQnHfEfMo6cnFOdRsD6ESvIEkTbQixPF7qQxeyiB37',
                            'network': true,
                            'video': true,
                            'console': true,
                            'visual': true,
                            'w3c': true,
                            'plugin': 'node_js-playwright',
                            'tunnel': false,
                            'tunnelName': '',
                            'geoLocation': '',
                        }
                    }))}`,
                },
            }
        },
        {
            name: "edge-windows",
            use: {
                ...devices["Desktop Edge"],
                connectOptions: {
                    wsEndpoint: `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify({
                        'browserName': 'MicrosoftEdge',
                        'browserVersion': 'latest',
                        'LT:Options': {
                            'platform': 'Windows 10',
                            'build': 'Playwright LambdaTest Certification',
                            'name': 'Test Scenario - Edge Windows',
                            'user': process.env.LT_USERNAME || 'BalaSubrahmanyamb',
                            'accessKey': process.env.LT_ACCESS_KEY || 'LT_2iNHxuQnHfEfMo6cnFOdRsD6ESvIEkTbQixPF7qQxeyiB37',
                            'network': true,
                            'video': true,
                            'console': true,
                            'visual': true,
                            'w3c': true,
                            'plugin': 'node_js-playwright',
                            'tunnel': false,
                            'tunnelName': '',
                            'geoLocation': '',
                        }
                    }))}`,
                },
            }
        }
    ],

    testMatch: ["tests/*.spec.ts"],
    use: {
        baseURL: "https://www.lambdatest.com/selenium-playground",
        headless: false,
        screenshot: "off",
        video: "off",
        trace: "off",
        launchOptions: {
            // slowMo: 1000
        },
    },
    timeout: 30000,
    //retries: 1,
    workers: 1,
    fullyParallel: true,
    reporter: "html"
};

export default config;