import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { api } from "../api/client";
import type { Category, Product, SiteSettings } from "../types";

interface StorefrontData {
  settings: SiteSettings | null;
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  reload: () => void;
}

const StorefrontContext = createContext<StorefrontData | null>(null);

export function StorefrontProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([api.getSettings(), api.getProducts(), api.getCategories()])
      .then(([s, p, c]) => {
        if (!active) return;
        setSettings(s);
        setProducts(p);
        setCategories(c);
        setError(null);
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [nonce]);

  return (
    <StorefrontContext.Provider
      value={{
        settings,
        products,
        categories,
        loading,
        error,
        reload: () => setNonce((n) => n + 1),
      }}
    >
      {children}
    </StorefrontContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useStorefront(): StorefrontData {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    throw new Error("useStorefront must be used within a StorefrontProvider");
  }
  return ctx;
}
