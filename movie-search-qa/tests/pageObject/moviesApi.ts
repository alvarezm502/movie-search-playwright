import { APIRequestContext, expect } from '@playwright/test';

export class MoviesApi {
  readonly apiKey = process.env.API_KEY;
  private apiBaseUrl = process.env.API_BASE_URL;
  constructor(private api: APIRequestContext) {}

  async searchMovie(title: string) {
    const response = await this.api.get(`${this.apiBaseUrl}/?s=${title}&apikey=${this.apiKey}`);
    expect(response.status()).toBe(200);
    return response.json();
  }
}