const { setWorldConstructor, World } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('@playwright/test');

class CustomWorld extends World {
    constructor(options) {
        super(options);

    this.browser = null;

    this.context = null;

    this.page = null;

    }


    async init(browserType = 'chromium', options = {}) {
    try {
        console.log(`Launching browser: ${browserType}`);

        const isCI = process.env.CI || process.env.GITHUB_ACTIONS;
        const defaultHeadless = isCI ? true : false;

        const browserLaunchOptions = {
            headless: options.headless !== undefined ? options.headless : defaultHeadless,
            args: options.args || [],
        };

        // ✅ proper browser handling (no hardcoding issue)
        switch (browserType.toLowerCase()) {

            case 'chrome':
                this.browser = await chromium.launch({
                    ...browserLaunchOptions,
                    channel: 'chrome'
                });
                break;

            case 'edge':
                this.browser = await chromium.launch({
                    ...browserLaunchOptions,
                    channel: 'msedge'
                });
                break;

            case 'chromium':
                this.browser = await chromium.launch(browserLaunchOptions);
                break;

            case 'firefox':
                this.browser = await firefox.launch(browserLaunchOptions);
                break;

            case 'webkit':
                this.browser = await webkit.launch(browserLaunchOptions);
                break;

            default:
                throw new Error(`Unsupported browser: ${browserType}`);
        }

        console.log("Browser launched successfully.");

        this.context = await this.browser.newContext({
            viewport: null,
            // recordVideo: options.recordVideo || null,
        });

        console.log("Browser context created successfully.");

        this.page = await this.context.newPage();
        await this.page.setViewportSize({ width: 1920, height: 1080 });
        console.log("New page created successfully.");

    } catch (error) {
        console.error("Error during browser initialization:", error);
        throw error;
    }
}

//to unclose browser need to comment this below function

    // async close() {
    //     try {
    //         if (this.page) {
    //             console.log("Closing page...");
    //             await this.page.close();
    //         }
    //         if (this.context) {
    //             console.log("Closing context...");
    //             await this.context.close();
    //         }
    //         if (this.browser) {
    //             console.log("Closing browser...");
    //             await this.browser.close();
    //         }
    //     } catch (error) {
    //         console.error("Error during browser closure:", error);
    //     }
    // }
}

setWorldConstructor(CustomWorld);

module.exports = CustomWorld;
