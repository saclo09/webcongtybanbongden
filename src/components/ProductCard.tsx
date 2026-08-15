import { useCart } from "../cart/CartContext";
import type { Product } from "../types";
import { formatVnd } from "../utils/format";
import { effectivePrice } from "../utils/price";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const onSale = product.salePrice != null && product.salePrice > 0;
  const outOfStock = product.stock <= 0;

  return (
    <article className="product-card">
      <div className="product-thumb" aria-hidden="true">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} loading="lazy" />
        ) : (
          <span className="product-thumb-emoji">{product.emoji}</span>
        )}
        {onSale && <span className="product-badge">Giảm giá</span>}
      </div>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <ul className="product-specs">
          {product.wattage > 0 && (
            <li>
              <strong>{product.wattage}W</strong> công suất
            </li>
          )}
          {product.lumens > 0 && (
            <li>
              <strong>{product.lumens}</strong> lumen
            </li>
          )}
          {product.colorTemp && <li>{product.colorTemp}</li>}
        </ul>
      </div>
      <div className="product-footer">
        <span className="product-price">
          {onSale && (
            <s className="product-price-old">{formatVnd(product.price)}</s>
          )}
          {formatVnd(effectivePrice(product))}
        </span>
        <button
          type="button"
          className="btn btn-primary"
          disabled={outOfStock}
          onClick={() => addToCart(product)}
        >
          {outOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
