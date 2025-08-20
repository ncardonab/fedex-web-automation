import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RateAndShipPage } from '../pages/RateAndShip';
import { setupAntiDetection, navigateWithDelay } from '../utils/browser-setup';


test.beforeEach(async ({ page }) => {
  // Setup anti-detection measures
  await setupAntiDetection(page);
  
  // Navigate to the site with delay
  await navigateWithDelay(page, 'https://www.fedex.com/en-us/home.html');
  // Wait for navigation to complete
  await page.waitForLoadState('networkidle');
  
  const homePage = new HomePage(page);
  await homePage.clickGeoLocatorUSButton();
  await homePage.clickRejectAllCookiesButton();
});

test('should display error message due to accessing the page via an automator', async ({ page }) => {
  const homePage = new HomePage(page);
  const rateAndShipPage = new RateAndShipPage(page);

  await homePage.clickRateAndShipButton();

  const errorMessageLocator = rateAndShipPage.getErrorMessage();
  await expect(await errorMessageLocator).toBeVisible();
});
