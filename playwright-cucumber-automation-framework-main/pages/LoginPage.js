/**
 * LoginPage.js - Page Object for Translate.Video Sign-In
 * 
 * This page object handles the multi-step sign-in flow:
 * Step 1: Email entry and submission
 * Step 2: OTP entry and submission
 * Step 3: Dashboard verification
 * 
 * Usage in step definitions:
 *   const loginPage = new LoginPage(this.page);
 *   await loginPage.goto(url);
 *   await loginPage.enterEmail(email);
 *   await loginPage.enterOTP(otp);
 *   await loginPage.verifyDashboardLoaded();
 */

const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;

    // Email page selectors
    this.emailInput = 'input[type="email"]';
    this.emailSubmitButton = '//button[text()="Get OTP"]'; // button to submit email

    // OTP page selectors
    this.otpInput = '//input[contains(@aria-label, "Character 1")]'; // common OTP input patterns
    this.otpSubmitButton = '//button[text()="Confirm"]'; // button to submit OTP

    // Dashboard selectors (verification)
    this.dashboardTitle = 'h1, [data-testid="dashboard-title"]';
    this.userMenu = '//div[text()="H"]';
    this.errorMessage = '.error-message, .alert-danger, [role="alert"]';
  }

  /**
   * Navigate to login page
   */
  async goto(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Step 1: Enter email and submit
   * This moves to the OTP page
   */
  async enterEmail(email) {
    try {
      // Wait for email input to be visible
      await expect(this.page.locator(this.emailInput)).toBeVisible({ timeout: 10000 });

      // Fill email
      await this.page.fill(this.emailInput, email);
      console.log(`✓ Email entered: ${email}`);

      // Click email submit button
      await this.page.click(this.emailSubmitButton);
      console.log('✓ Email submitted');

      // Wait for page to navigate/load (OTP page should appear)
      await this.page.waitForLoadState('networkidle');
      console.log('✓ Navigated to OTP page');
    } catch (error) {
      console.error('Error entering email:', error);
      throw error;
    }
  }

  /**
   * Step 2: Enter OTP and submit
   * This moves to the dashboard
   */
  async enterOTP(otp) {
    try {
      // Wait for OTP input to be visible
      // await expect(this.page.locator(this.otpInput)).toBeVisible({ timeout: 10000 });

      // Fill OTP
      for (let i = 0; i < otp.length; i++) {
        const index = i + 1;

        await this.page.locator(`//input[contains(@aria-label, "Character ${index}")]`)
          .fill(otp[i]);
      }
      console.log(`✓ OTP entered: ${otp}`);

      // Click OTP submit button
      await this.page.click(this.otpSubmitButton);
      console.log('✓ OTP submitted');

      // Wait for dashboard to load
      await this.page.waitForLoadState('networkidle');
      console.log('✓ Navigated to dashboard');
    } catch (error) {
      console.error('Error entering OTP:', error);
      throw error;
    }
  }

  /**
   * Verify dashboard is loaded (successful login)
   */
  async verifyDashboardLoaded() {
    try {
      // Wait for dashboard element to be visible
      // await expect(this.page.locator(this.dashboardTitle).first()).toBeVisible({ timeout: 10000 });
      await this.page.click(`//button[text()="Skip"]`); // example of a dashboard element to confirm login
      console.log('✓ Dashboard verified - Sign-in successful');
    } catch (error) {
      console.error('Dashboard not found - sign-in may have failed:', error);
      throw error;
    }
  }

  /**
   * Check if error message is displayed
   */
  async getErrorMessage() {
    try {
      const error = await this.page.textContent(this.errorMessage);
      return error || null;
    } catch {
      return null;
    }
  }

  /**
   * Verify user is logged in by checking user menu
   */
  async verifyUserLoggedIn(expectedEmail) {
    try {
      await expect(this.page.locator(this.userMenu)).toBeVisible({ timeout: 5000 });
      console.log(`User ${expectedEmail} is logged in`);
    } catch (error) {
      console.error('User menu not found - user may not be logged in:', error);
      throw error;
    }
  }

  /**
   * Logout (if available)
   */
  async logout() {
    try {
      await this.page.click(this.userMenu);
      const logoutButton = '//button[text()="Sign Out"]';
      await this.page.click(logoutButton);
      await this.page.waitForLoadState('networkidle');
      console.log('Logged out successfully');
    } catch (error) {
      console.error('Error during logout:', error);
      throw error;
    }
  }
}

module.exports = LoginPage;
