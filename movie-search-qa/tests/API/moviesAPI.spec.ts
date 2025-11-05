import { test, expect } from '@playwright/test';
import { MoviesApi } from '../pageObject/moviesApi';

test.describe('Movies API', () => {
  test('GET /movies returns valid results', async ({ request}) => {
    const api = new MoviesApi(request);
    const data = await api.searchMovie('Batman');
    expect(Array.isArray(data.Search)).toBeTruthy();
  });

  test('GET /movies invalid query returns empty', async ({ request }) => {
    const api = new MoviesApi(request);
    const data = await api.searchMovie('xyz123');
    expect(data.Response).toBe('False');
  });
});