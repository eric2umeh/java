import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { login as loginRequest, register as registerRequest, setAuthToken } from '../api/client';
import type { AuthResponse, Role } from '../api/types';

interface AuthContextValue {
  user: AuthResponse | null;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, role: Role) => Promise<void>;
  logout: () => void;
  hasRole: (...roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'operations-hub-auth';

function readStoredUser(): AuthResponse | null {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return null;
  }
  const parsed = JSON.parse(raw) as AuthResponse;
  if (parsed.token) {
    setAuthToken(parsed.token);
  }
  return parsed;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(() => readStoredUser());

  useEffect(() => {
    setAuthToken(user?.token ?? null);
  }, [user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      async login(email, password) {
        const response = await loginRequest(email, password);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(response));
        setAuthToken(response.token);
        setUser(response);
      },
      async register(fullName, email, password, role) {
        const response = await registerRequest(fullName, email, password, role);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(response));
        setAuthToken(response.token);
        setUser(response);
      },
      logout() {
        localStorage.removeItem(STORAGE_KEY);
        setAuthToken(null);
        setUser(null);
      },
      hasRole(...roles) {
        return user ? roles.includes(user.role) : false;
      },
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
