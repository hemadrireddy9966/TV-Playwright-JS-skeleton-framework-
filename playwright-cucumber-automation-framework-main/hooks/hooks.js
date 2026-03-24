const { Before, After, AfterStep, AfterAll, BeforeAll, setDefaultTimeout } = require('@cucumber/cucumber');
const fs = require('fs');
const path = require('path');
const config = require('../config/testConfig.json')
require('../utils/world');

const Logger = require('../utils/logger');
const { expect } = require('@playwright/test');
// const { objectHandler } = require('../pages/objectHandler');


setDefaultTimeout(60000); // Set default timeout to 60 seconds

Before(async function (scenario) {
    Logger.scenarioStart(scenario.pickle.name);
});

After(function (scenario) {
    Logger.scenarioEnd(
        scenario.pickle.name,
        scenario.result.status
    );
});

BeforeAll(() => {
    const allureResultsPath = path.resolve(process.cwd(), "allure-results");

    // Ensure allure-results directory exists
    try {
        fs.mkdirSync(allureResultsPath, { recursive: true });
        console.log("Ensured allure-results directory exists.");
    } catch (error) {
        console.error("Error ensuring allure-results directory:", error.message);
        throw error;
    }

    // Create Environment Data in the report
    try {
        const environmentData = `
        OS=${process.platform}
        Browser=${config.browserType}
        NodeVersion=${process.version}
        URL=${config.url}
        `;
        fs.writeFileSync(
            path.join(allureResultsPath, "environment.properties"),
            environmentData
        );
        console.log("Environment properties file written.");
    } catch (error) {
        console.error("Error writing environment.properties file:", error.message);
        throw error;
    }

    // Add Categories in the report
    try {
        const categoriesPath = path.resolve(__dirname, "../config/categories.json");
        const destinationPath = path.join(allureResultsPath, "categories.json");
        const categories = fs.readFileSync(categoriesPath, "utf-8");
        fs.writeFileSync(destinationPath, categories);
        console.log("Categories file loaded and written to allure-results.");
    } catch (error) {
        console.error("Error loading categories:", error.message);
        throw error;
    }

    // Add Executor Information
    try {
        const executorPath = path.join(allureResultsPath, "executor.json");
        const isGithubActions = process.env.GITHUB_ACTIONS === "true";

        const executorData = isGithubActions
            ? {
                name: "GitHub Actions",
                type: "CI/CD",
                url: `https://github.com/${process.env.GITHUB_REPOSITORY}/actions`,
                buildName: `GitHub Actions Build #${process.env.GITHUB_RUN_NUMBER}`,
                buildUrl: process.env.GITHUB_RUN_URL,
                reportUrl: `https://${process.env.GITHUB_REPOSITORY_OWNER}.github.io/${process.env.GITHUB_REPOSITORY}/allure-report/`,
                infrastructure: "GitHub Actions",
                environment: process.env.TEST_ENV || "QA",
            }
            : {
                name: "Local Execution",
                type: "Local",
                url: "http://localhost:3000",
                buildName: "Local Execution",
                buildUrl: "http://localhost:3000",
                reportUrl: "http://localhost:3000/allure-report",
                infrastructure: "Local Machine",
                environment: process.env.TEST_ENV || "Local",
            };

        fs.writeFileSync(executorPath, JSON.stringify(executorData, null, 2));
        console.log(
            `Executor information written to allure-results: ${isGithubActions ? "GitHub Actions" : "Local Execution"
            }`
        );
    } catch (error) {
        console.error("Error writing executor information:", error.message);
        throw error;
    }
    // creating a new screenshots folder and removing earlier folder 



    try {
        const screenshotsDir = path.resolve(process.cwd(), 'screenshots');

        if (fs.existsSync(screenshotsDir)) {
            fs.rmSync(screenshotsDir, { recursive: true, force: true });
            console.log('old screenshots folder removed');
        }

        fs.mkdirSync(screenshotsDir, { recursive: true });
        console.log('fresh screenshots folder created');
    } catch (error) {
        console.error("Error creating screenshots folder", error.message);
        throw error;
    }
});



Before(async function (scenario) {
    try {
        const tags = scenario.pickle.tags.map(tag => tag.name);

        if (!tags.includes('@api')) {
            console.log("Initializing browser...");

            const scenarioName = scenario.pickle.name.toLowerCase();
            console.log("scenario:", scenarioName);

            let browserType = config.browserType;

            if (scenarioName.includes('chrome')) {
                browserType = 'chrome';
            } else if (scenarioName.includes('edge')) {
                browserType = 'edge';
            } else if (scenarioName.includes('firefox')) {
                browserType = 'firefox';
            }

            console.log("final browser:", browserType);

            this.browserName = browserType;
            await this.init(browserType, {
                headless: config.headless,
                args: ['--start-maximized'],
            });

            await this.context.tracing.start({
                screenshots: true,
                snapshots: true
            });
            // this.page.setViewportSize({ width: 1920, height: 1080 });
            this.page.setDefaultTimeout(30000);
            await this.page.goto(config.url);

            console.log(`browser launched: ${browserType}`);
        } else {
            console.log("Skipping browser initialization for API scenario.");
        }

    } catch (error) {
        console.error("Error during browser initialization in Before hook:", error);
        throw error;
    }
});

AfterStep(async function ({ pickleStep }) {
    try {
        // skip api scenarios
        if (!this.page) return;

        // take screenshot after every step
        const stepName = pickleStep.text.replace(/[^\w\s]/gi, '');

        const screenshot = await this.page.screenshot({
            fullPage: true,
            path: `screenshots/${stepName}_${Date.now()}.png`
        });

        // attach to report with step name
        await this.attach(
            screenshot,
            'image/png'
        );

        console.log(`screenshot captured for step: ${pickleStep.text}`);
    } catch (error) {
        console.log('error taking step screenshot:', error.message);
    }
});

After(async function (scenario) {
    console.log('After hook triggered for scenario:', scenario.pickle.name);

    try {
        // Capture screenshot if the scenario fails
        if (scenario.result.status === 'FAILED' && this.page) {
            const screenshot = await this.page.screenshot();
            await this.attach(screenshot, 'image/png');
        }

        // Attach video if the scenario fails and video recording is enabled
        if (scenario.result.status === 'FAILED' && this.page && this.page.video) {
            console.log('Video recording found, attempting to attach...');
            try {
                const videoPath = await this.page.video().path();
                console.log(`Video path: ${videoPath}`);

                // In CI environments, skip video saving to avoid hanging
                const isCI = process.env.CI || process.env.GITHUB_ACTIONS;
                if (isCI) {
                    console.log('CI environment detected, skipping video save to avoid hanging...');
                    console.log('Videos will be available as artifacts from the browser context');
                } else {
                    // Local environment - use normal saveAs
                    await this.page.video().saveAs(videoPath);
                    console.log(`Video saved to: ${videoPath}`);

                    // Add a small delay to ensure file system sync
                    await new Promise(resolve => setTimeout(resolve, 500));

                    if (fs.existsSync(videoPath)) {
                        const video = fs.readFileSync(videoPath);
                        await this.attach(video, 'video/webm');
                        console.log(`Video attached for failed scenario: ${videoPath}`);
                    } else {
                        console.log('Video file not found after saving, skipping video attachment');
                    }
                }
            } catch (videoError) {
                console.log('Error attaching video:', videoError.message);
            }
        }

        // Save trace for failed scenarios
        if (scenario.result.status === 'FAILED' && this.context) {
            try {
                // Ensure traces directory exists
                const tracesDir = './traces';
                if (!fs.existsSync(tracesDir)) {
                    fs.mkdirSync(tracesDir, { recursive: true });
                }

                const tracePath = `./traces/${scenario.pickle.name.replace(/\s+/g, '_')}.zip`;
                await this.context.tracing.stop({ path: tracePath });
                console.log(`Trace saved for failed scenario: ${tracePath}`);

                // Attach the trace to Allure
                if (fs.existsSync(tracePath)) {
                    const traceFile = fs.createReadStream(tracePath);
                    await this.attach(traceFile, {
                        mediaType: 'application/zip',
                        fileName: `${scenario.pickle.name.replace(/\s+/g, '_')}.zip`,
                    });
                } else {
                    console.log('Trace file not found, skipping trace attachment');
                }
            } catch (traceError) {
                console.log('Error saving trace:', traceError.message);
            }
        } else if (this.context) {
            await this.context.tracing.stop(); // Stop tracing without saving for passed tests
        }
    } catch (error) {
        console.error('Error capturing attachments:', error);
    }

    if (this.browser) {
        console.log('Closing browser...');
        await this.close();
        console.log('Browser closed successfully.');
    }

});

AfterAll(() => {
    console.log('All test completed');
})
