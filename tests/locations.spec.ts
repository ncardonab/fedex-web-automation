import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { setupAntiDetection, navigateWithDelay } from '../utils/browser-setup';
import { LocationsPage } from '../pages/Locations';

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

test.describe('FedEx Locations Page', () => {
    test('should load the locations page', async ({ page }) => {
        const homePage = new HomePage(page);
        const locationsPage = new LocationsPage(page);

        await homePage.clickLocationsButton();

        await locationsPage.enterLocation('Medellín');
        await locationsPage.clickSearch();

        // await page.waitForTimeout(10000);

        // await expect(page.locator('[class="SpinnerModal-image"]')).not.toBeVisible();

        // await expect(await locationsPage.getFirstResult()).toBeVisible();
    });
});