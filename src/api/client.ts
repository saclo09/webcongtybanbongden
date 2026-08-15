import type {
  Category,
  Order,
  OrderStatus,
  Product,
  SiteSettings,
} from "../types";

const TOKEN_KEY = "denviet_admin_token";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
  auth = false,
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };
  if (auth) {
    const token = getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(`/api${path}`, { ...options, headers });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;

  if (!res.ok) {
    const message =
      (data && (data.error as string)) || `Lỗi ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export interface CheckoutItem {
  productId: string;
  quantity: number;
}

export interface CheckoutPayload {
  customer: {
    name: string;
    phone: string;
    address: string;
    note?: string;
  };
  items: CheckoutItem[];
}

export const api = {
  // Public
  getSettings: () => request<SiteSettings>("/settings"),
  getProducts: () => request<Product[]>("/products"),
  getCategories: () => request<Category[]>("/categories"),
  placeOrder: (payload: CheckoutPayload) =>
    request<{ id: string; code: string; total: number }>("/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  // Auth
  login: (username: string, password: string) =>
    request<{ token: string; user: { username: string } }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }),
  me: () => request<{ user: { username: string } }>("/auth/me", {}, true),
  updateAccount: (payload: {
    username?: string;
    currentPassword?: string;
    newPassword?: string;
  }) =>
    request<{ token: string; user: { username: string } }>(
      "/auth/account",
      { method: "PUT", body: JSON.stringify(payload) },
      true,
    ),

  // Admin — products
  getAllProducts: () => request<Product[]>("/products/all", {}, true),
  createProduct: (payload: Partial<Product>) =>
    request<Product>(
      "/products",
      { method: "POST", body: JSON.stringify(payload) },
      true,
    ),
  updateProduct: (id: string, payload: Partial<Product>) =>
    request<Product>(
      `/products/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      true,
    ),
  deleteProduct: (id: string) =>
    request<Product>(`/products/${id}`, { method: "DELETE" }, true),

  // Admin — categories
  createCategory: (payload: { name: string; order?: number }) =>
    request<Category>(
      "/categories",
      { method: "POST", body: JSON.stringify(payload) },
      true,
    ),
  updateCategory: (id: string, payload: { name?: string; order?: number }) =>
    request<Category>(
      `/categories/${id}`,
      { method: "PUT", body: JSON.stringify(payload) },
      true,
    ),
  deleteCategory: (id: string) =>
    request<Category>(`/categories/${id}`, { method: "DELETE" }, true),

  // Admin — orders
  getOrders: () => request<Order[]>("/orders", {}, true),
  updateOrderStatus: (id: string, status: OrderStatus) =>
    request<Order>(
      `/orders/${id}/status`,
      { method: "PATCH", body: JSON.stringify({ status }) },
      true,
    ),
  deleteOrder: (id: string) =>
    request<Order>(`/orders/${id}`, { method: "DELETE" }, true),

  // Admin — settings
  updateSettings: (payload: Partial<SiteSettings>) =>
    request<SiteSettings>(
      "/settings",
      { method: "PUT", body: JSON.stringify(payload) },
      true,
    ),
  resetSettings: () =>
    request<SiteSettings>("/settings/reset", { method: "POST" }, true),
};
