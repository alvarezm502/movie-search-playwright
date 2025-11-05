import { test, expect } from '@playwright/test';
import { SearchPage } from '../pageObject/moveSearchPage';

test.describe('Movie Search - UI', () => {
  test('Search valid movie shows results', async ({ page }) => {
    const searchPage = new SearchPage(page);
    await page.goto('/');
    await searchPage.searchForMovie('Batman');
    const results = await page.locator('.movieList').count();
    expect(results).toBeGreaterThan(0);
  });

  test('Invalid movie returns no results message', async ({ page }) => {
    const searchPage = new SearchPage(page);
    await page.goto('/');
    await searchPage.searchForMovie('xyz123');
    await searchPage.checkInvalidMovie();
  });
});