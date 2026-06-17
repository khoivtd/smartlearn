import { env } from '@/lib/env';
import { ApiError } from './errors';

type RequestOptions = RequestInit & {
  authToken?: string;
};

export class ApiClient {
  constructor(private readonly baseUrl: string) {}

  async get<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      ...options,
      method: 'GET',
      headers: this.createHeaders(options)
    });

    if (!response.ok) {
      throw new ApiError(`Request failed: ${path}`, response.status);
    }

    return (await response.json()) as T;
  }

  private createHeaders(options: RequestOptions) {
    return {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(options.authToken ? { Authorization: `Bearer ${options.authToken}` } : {}),
      ...options.headers
    };
  }
}

export const apiClient = new ApiClient(env.apiBaseUrl);
