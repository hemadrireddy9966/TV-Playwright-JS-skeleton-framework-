/**
 * Report Generation Utility
 * 
 * This script generates HTML reports from Cucumber JSON output files.
 * It processes test results and creates formatted HTML reports for viewing.
 * 
 * @author Your Name
 * @version 1.0.0
 * @since 2024
 */
const config = require('./config/testConfig.json')
const reporter = require('cucumber-html-reporter');
const executionDate = new Date().toLocaleString();
/**
 * Configuration options for HTML report generation
 * 
 * @type {Object}
 */
const options = {
    theme: 'bootstrap',
    jsonFile: './cucumber-report/cucumber_report.json',
    output: './cucumber-report/cucumber_report.html',
    reportSuiteAsScenarios: true,
    launchReport: true,
    metadata: {
        "App Version": "1.0.0",
        "Test Environment": "STAGING",
        "Browser": "config.browserType",
        "Platform": "Windows 10",
        "Parallel": "Scenarios",
        'Execution Date': executionDate,
        "Executed": "Remote"
    },
    storeScreenshots: true,
    screenshotsDirectory: './screenshots/',
    reportFailedUrl: true,
};


reporter.generate(options);
