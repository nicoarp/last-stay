import type { ApiResponse } from '@last-stay/shared';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export class ApiClient {
  private token?: string;

  setToken(token: string) {
    this.token = token;
  }

  clearToken() {
    this.token = undefined;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  }

  // Auth endpoints
  async registerProvider(data: any) {
    return this.request('/auth/register/provider', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async login(email: string, password: string) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  // Provider endpoints
  async getProviderDashboard() {
    return this.request('/provider/dashboard');
  }

  async getProviderOffers(includeExpired = false) {
    return this.request(`/provider/offers?includeExpired=${includeExpired}`);
  }

  async createOffer(data: any) {
    return this.request('/provider/offers', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateOffer(id: string, data: any) {
    return this.request(`/provider/offers/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  // Public endpoints
  async getOffers(filters?: any) {
    const params = new URLSearchParams(filters).toString();
    return this.request(`/offers${params ? `?${params}` : ''}`);
  }

  async getOfferDetails(id: string) {
    return this.request(`/offers/${id}`);
  }
}

export const apiClient = new ApiClient();