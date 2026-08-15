import type { Product } from "../types";

export function effectivePrice(product: Product): number {
  return product.salePrice != null && product.salePrice > 0
    ? product.salePrice
    : product.price;
}
