export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  salePrice: number | null;
  wattage: number;
  lumens: number;
  colorTemp: string;
  emoji: string;
  imageUrl: string;
  stock: number;
  featured: boolean;
  visible: boolean;
  description: string;
  order: number;
  createdAt?: string;
}

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface HeroStat {
  id: string;
  value: string;
  label: string;
}

export interface Feature {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface SiteSettings {
  brand: {
    name: string;
    tagline: string;
    logoEmoji: string;
    primaryColor: string;
    accentColor: string;
  };
  announcement: {
    enabled: boolean;
    text: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    bulbEmoji: string;
    stats: HeroStat[];
  };
  about: {
    heading: string;
    description: string;
    features: Feature[];
  };
  contact: {
    companyName: string;
    hotline: string;
    email: string;
    address: string;
    freeShipThreshold: number;
  };
}

export type OrderStatus =
  | "new"
  | "confirmed"
  | "shipping"
  | "done"
  | "cancelled";

export interface OrderItem {
  productId: string;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  code: string;
  seq: number;
  customer: {
    name: string;
    phone: string;
    address: string;
    note: string;
  };
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}
