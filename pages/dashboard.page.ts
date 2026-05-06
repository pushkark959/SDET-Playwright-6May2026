import { type Locator, type Page } from '@playwright/test';

/** Inventory (post-login) page on Swag Labs. */
export class DashboardPage {
  readonly page: Page;
  readonly productsHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsHeading = page.locator('.title').filter({ hasText: 'Products' });
  }
}
