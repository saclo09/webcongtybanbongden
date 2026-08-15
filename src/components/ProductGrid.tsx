import { useMemo, useState } from "react";
import type { Category, Product } from "../types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  categories: Category[];
}

const ALL = "Tất cả";

export function ProductGrid({ products, categories }: ProductGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>(ALL);

  const chips = useMemo(() => {
    const names = categories
      .slice()
      .sort((a, b) => a.order - b.order)
      .map((c) => c.name);
    return [ALL, ...names];
  }, [categories]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === ALL) {
      return products;
    }
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory, products]);

  return (
    <section id="san-pham" className="section">
      <div className="container">
        <div className="section-head">
          <h2>Sản phẩm nổi bật</h2>
          <p>Đèn LED chính hãng, tiết kiệm điện, bảo hành 24 tháng.</p>
        </div>

        <div
          className="category-filter"
          role="tablist"
          aria-label="Lọc theo danh mục"
        >
          {chips.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={
                "chip" + (activeCategory === category ? " chip-active" : "")
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {visibleProducts.length === 0 ? (
          <p className="empty-note">Chưa có sản phẩm trong danh mục này.</p>
        ) : (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
