import { Page, Locator } from '@playwright/test';

export class HomePage {
    readonly page: Page;

    readonly geoLocatorUSButton: Locator;
    readonly rateAndShipButton: Locator;
    readonly locationsButton: Locator;
    readonly rejectAllCookiesButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.geoLocatorUSButton = page.locator('[class*="fxg-geo-locator__button"][data-country-code="us"]');
        this.rateAndShipButton = page.locator('li#cubeOnePar > button');
        this.locationsButton = page.locator('li#cubeThreePar > button');
        this.rejectAllCookiesButton = page.locator('button:has-text("REJECT ALL COOKIES")');
    }

    async clickRejectAllCookiesButton(): Promise<void> {
        await this.rejectAllCookiesButton.click();
    }

    async clickGeoLocatorUSButton(): Promise<void> {
        await this.geoLocatorUSButton.click();
    }

    async clickRateAndShipButton(): Promise<void> {
        await this.rateAndShipButton.click();
    }

    async clickLocationsButton(): Promise<void> {
        await this.locationsButton.click();
    }
}