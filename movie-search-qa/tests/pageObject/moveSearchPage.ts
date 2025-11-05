import { Page, expect } from '@playwright/test';

export class SearchPage {
  readonly page: Page;
  readonly searchInput;
  readonly searchButton;
  readonly searchFailed;

  constructor(page: Page) {
    this.page = page;
    // Define locators
    this.searchInput = page.getByPlaceholder('Search movies...');
    this.searchButton = page.locator('button[type="submit"]');
    this.searchFailed = page.getByText('Search failed');
  }

  // Fill search input
  async enterSearch(query: string) {
    await this.searchInput.fill(query);
  }

  // Submit search
  async submitSearch() {
    await this.searchButton.click();
  }

  // Search failed
  async checkInvalidMovie() {
    await expect(this.searchFailed).toBeVisible();
  }

  // Combined search method
  async searchForMovie(query: string) {
    await this.enterSearch(query);
    await this.submitSearch();
  }
}
