import { useCart } from "../cart/CartContext";
import type { Product } from "../types";
import { formatVnd } from "../utils/format";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div className="product-thumb" aria-hidden="true">
        {product.emoji}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <ul className="product-specs">
          <li>
            <strong>{product.wattage}W</strong> công suất
          </li>
          <li>
            <strong>{product.lumens}</strong> lumen
          </li>
          <li>{product.colorTemp}</li>
        </ul>
      </div>
      <div className="product-footer">
        <span className="product-price">{formatVnd(product.price)}</span>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => addToCart(product)}
        >
          Thêm vào giỏ
        </button>
      </div>
    </article>
  );
}
