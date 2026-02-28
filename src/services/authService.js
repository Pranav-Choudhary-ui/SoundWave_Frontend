import { apiClient } from "@/repositories/apiClient";

class AuthService {
  async register(payload) {
    const res = await apiClient.post("/api/auth/register", payload);
    return res.user;
  }

  async login(payload) {
    const res = await apiClient.post("/api/auth/login", payload);
    return res.user;
  }

  async logout() {
    await apiClient.post("/api/auth/logout");
  }
}

export const authService = new AuthService();
