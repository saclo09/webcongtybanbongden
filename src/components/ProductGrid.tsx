import { useMemo, useState } from "react";
import { categories, products } from "../data/products";
import { ProductCard } from "./ProductCard";

export function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("Tất cả");

  const visibleProducts = useMemo(() => {
    if (activeCategory === "Tất cả") {
      return products;
    }
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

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
          {categories.map((category) => (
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

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
