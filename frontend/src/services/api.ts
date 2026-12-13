import axios, { AxiosError } from "axios";
import type {
  AuthStatusResponse,
  AuthTokenResponse,
  LoginPayload,
  PasswordChangePayload,
  ProfileUpdatePayload,
  RegisterPayload,
  User,
} from "../types/auth";

export const TOKEN_STORAGE_KEY = "velora_access_token";

export function getStoredToken(): string | null {
  return (
    localStorage.getItem(TOKEN_STORAGE_KEY) ||
    sessionStorage.getItem(TOKEN_STORAGE_KEY)
  );
}

export function saveToken(token: string, rememberMe: boolean): void {
  clearStoredToken();
  if (rememberMe) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
  }
}

export function clearStoredToken(): void {
  localStorage.removeItem(TOKEN_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
}

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function extractApiError(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<{
      detail?: string | Array<{ msg?: string; loc?: string[] }>;
    }>;
    const detail = axiosError.response?.data?.detail;
    if (typeof detail === "string" && detail.trim()) {
      return detail;
    }
    if (Array.isArray(detail) && detail.length > 0) {
      const firstMsg = detail[0]?.msg;
      if (firstMsg) {
        return firstMsg.replace(/^Value error,\s*/i, "");
      }
    }
    if (axiosError.code === "ERR_NETWORK") {
      return "Unable to reach the VELORA authentication server. Please verify the backend is running.";
    }
  }
  return fallback;
}

export const authApi = {
  async register(payload: RegisterPayload): Promise<AuthTokenResponse> {
    const { data } = await apiClient.post<AuthTokenResponse>(
      "/api/auth/register",
      payload
    );
    return data;
  },

  async login(payload: LoginPayload): Promise<AuthTokenResponse> {
    const { data } = await apiClient.post<AuthTokenResponse>(
      "/api/auth/login",
      payload
    );
    return data;
  },

  async getStatus(): Promise<AuthStatusResponse> {
    const { data } = await apiClient.get<AuthStatusResponse>("/api/auth/status");
    return data;
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await apiClient.get<User>("/api/users/me");
    return data;
  },

  async updateProfile(payload: ProfileUpdatePayload): Promise<User> {
    const { data } = await apiClient.patch<User>("/api/users/me", payload);
    return data;
  },

  async changePassword(
    payload: PasswordChangePayload
  ): Promise<{ message: string }> {
    const { data } = await apiClient.post<{ message: string }>(
      "/api/users/me/password",
      payload
    );
    return data;
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/api/auth/logout");
    } catch {
      // Client-side token removal still ends the local session cleanly.
    }
  },
};
