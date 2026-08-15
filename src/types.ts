export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  wattage: number;
  lumens: number;
  colorTemp: string;
  emoji: string;
  description: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
}
