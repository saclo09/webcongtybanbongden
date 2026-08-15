import type { Product } from "../types";

export const DEFAULT_PRODUCT_IMAGE = "/images/default-generic.webp";

/** Returns the product image, falling back to a default image when none is set. */
export function productImage(product: Pick<Product, "imageUrl">): string {
  return product.imageUrl && product.imageUrl.trim()
    ? product.imageUrl
    : DEFAULT_PRODUCT_IMAGE;
}
