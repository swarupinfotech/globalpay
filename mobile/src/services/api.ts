const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

class ApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    return data;
  }

  async login(email: string, password: string) {
    return this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async signup(name: string, email: string, password: string) {
    return this.request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
  }

  async createIndianPayment(data: {
    amount: number;
    purpose: string;
    customerName: string;
    customerEmail?: string;
    customerPhone?: string;
  }) {
    return this.request('/api/payments/upi', {
      method: 'POST',
      body: JSON.stringify({ ...data, currency: 'INR' }),
    });
  }

  async createInternationalPayment(data: {
    amount: number;
    currency: string;
    method: string;
    customerName: string;
    customerEmail: string;
  }) {
    return this.request('/api/payments/international', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async verifyPayment(referenceId: string) {
    return this.request(`/api/payments/verify?referenceId=${referenceId}`);
  }

  async getPaymentHistory(page = 1, limit = 20) {
    return this.request(`/api/payments/history?page=${page}&limit=${limit}`);
  }

  async getDashboardStats() {
    return this.request('/api/admin/dashboard');
  }
}

export const api = new ApiService();
export default api;
