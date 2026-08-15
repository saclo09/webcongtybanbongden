import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api, getToken, setToken } from "../api/client";

interface AuthContextValue {
  username: string | null;
  ready: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setSession: (token: string, username: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!getToken()) {
      setReady(true);
      return;
    }
    api
      .me()
      .then((res) => setUsername(res.user.username))
      .catch(() => {
        setToken(null);
        setUsername(null);
      })
      .finally(() => setReady(true));
  }, []);

  const value: AuthContextValue = {
    username,
    ready,
    login: async (u, p) => {
      const res = await api.login(u, p);
      setToken(res.token);
      setUsername(res.user.username);
    },
    logout: () => {
      setToken(null);
      setUsername(null);
    },
    setSession: (token, u) => {
      setToken(token);
      setUsername(u);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
