import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  authApi,
  clearStoredToken,
  getStoredToken,
  saveToken,
} from "../services/api";
import type { LoginPayload, RegisterPayload, User } from "../types/auth";

interface AuthContextValue {
  user: User | null;
  tokenExpiresAt: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<User>;
  register: (payload: RegisterPayload) => Promise<User>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  setUserData: (user: User) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [tokenExpiresAt, setTokenExpiresAt] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const refreshUser = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setTokenExpiresAt(null);
      setIsLoading(false);
      return;
    }

    try {
      const status = await authApi.getStatus();
      setUser(status.user);
      setTokenExpiresAt(status.token_expires_at);
    } catch {
      clearStoredToken();
      setUser(null);
      setTokenExpiresAt(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshUser();
  }, [refreshUser]);

  const login = useCallback(async (payload: LoginPayload) => {
    const response = await authApi.login(payload);
    saveToken(response.access_token, payload.remember_me);
    setUser(response.user);
    const expiresAt = new Date(
      Date.now() + response.expires_in_minutes * 60_000
    ).toISOString();
    setTokenExpiresAt(expiresAt);
    return response.user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const response = await authApi.register(payload);
    saveToken(response.access_token, true);
    setUser(response.user);
    const expiresAt = new Date(
      Date.now() + response.expires_in_minutes * 60_000
    ).toISOString();
    setTokenExpiresAt(expiresAt);
    return response.user;
  }, []);

  const logout = useCallback(async () => {
    if (getStoredToken()) {
      await authApi.logout();
    }
    clearStoredToken();
    setUser(null);
    setTokenExpiresAt(null);
  }, []);

  const setUserData = useCallback((updated: User) => {
    setUser(updated);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        tokenExpiresAt,
        isLoading,
        isAuthenticated: Boolean(user),
        login,
        register,
        logout,
        refreshUser,
        setUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider.");
  }
  return ctx;
}
