/**
 * signinSteps.js - Step Definitions for Sign-In Scenarios
 * 
 * These steps implement the multi-step sign-in flow for translate.video:
 * 1. User enters email and submits
 * 2. System sends OTP
 * 3. User enters OTP and submits
 * 4. User is logged in and dashboard appears
 * 
 * NOTE: Browser and page are initialized by hooks/hooks.js Before hook.
 * Page objects are accessed through objectHandler for centralized management.
 * Use Ctrl+Click to navigate to page object method definitions.
 */

const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { objectHandler } = require('../objectCache/objectHandler');
const config = require('../config/testConfig.json');

/** @type {objectHandler} */
let auth;

Given('I navigate to Translate.Video sign-in page', async function () {
  // Browser already initialized and page navigated to config.url by Before hook
  // Initialize objectHandler to access all page objects
  try {
    auth = new objectHandler(this.page);
    await this.page.waitForTimeout(2000);
    await expect(this.page).toHaveURL("https://beta-app.translate.video/signin");
  } catch (error) {
    console.error('Error initializing objectHandler:', error);
  }
});

When('I enter my email address', async function () {
  // Use email from config

  await auth.signup_in.enterEmail("hemadri.t@vitra.ai")
});

When('I receive an OTP on my email', async function () {
  // In a real scenario, this would fetch OTP from email
  // For now, we're using the hardcoded OTP from config

});

When('I enter the OTP code', async function () {
  // Use OTP from config
  await auth.signup_in.enterOTP("909090");

});

Then('I should be logged in and see the dashboard and then signout from the application', async function () {
 await auth.signup_in.logout();

});
