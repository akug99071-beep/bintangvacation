import axios from '../lib/axios';
import type { AuthResponse, ApiResponse, User } from '../types/index';

class AuthService {
  async register(data: { email: string; password: string; fullName: string; phone: string }) {
    const response = await axios.post<ApiResponse<{ user: User }>>('/auth/register', data);
    return response.data;
  }

  async login(data: { email: string; password: string }) {
    const response = await axios.post<AuthResponse>('/auth/login', data);
    if (response.data.success) {
      localStorage.setItem('accessToken', response.data.data.accessToken);
      localStorage.setItem('refreshToken', response.data.data.refreshToken);
      localStorage.setItem('user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  }

  logout() {
    localStorage.clear();
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }
}

export default new AuthService();
