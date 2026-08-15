import { useState } from "react";
import { CartProvider } from "./cart/CartContext";
import { Header } from "./components/Header";
import { ProductGrid } from "./components/ProductGrid";
import { CartDrawer } from "./components/CartDrawer";
import { CheckoutModal } from "./components/CheckoutModal";

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <CartProvider>
      <a id="top" />
      <Header onOpenCart={() => setCartOpen(true)} />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <p className="hero-eyebrow">Chiếu sáng cho mọi không gian</p>
              <h1>
                Bóng đèn LED chính hãng,
                <br />
                tiết kiệm điện đến 80%
              </h1>
              <p className="hero-lead">
                Đèn Việt cung cấp bóng đèn và thiết bị chiếu sáng cho gia đình,
                văn phòng và công trình. Bảo hành 24 tháng, giao hàng toàn quốc.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#san-pham">
                  Mua ngay
                </a>
                <a className="btn btn-ghost" href="#gioi-thieu">
                  Tìm hiểu thêm
                </a>
              </div>
              <ul className="hero-stats">
                <li>
                  <strong>10+</strong> năm kinh nghiệm
                </li>
                <li>
                  <strong>50.000+</strong> khách hàng
                </li>
                <li>
                  <strong>24 tháng</strong> bảo hành
                </li>
              </ul>
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="hero-bulb">💡</span>
            </div>
          </div>
        </section>

        <ProductGrid />

        <section id="gioi-thieu" className="section section-alt">
          <div className="container about-grid">
            <div>
              <h2>Vì sao chọn Đèn Việt?</h2>
              <p>
                Chúng tôi là nhà phân phối thiết bị chiếu sáng uy tín, cam kết
                sản phẩm chính hãng với mức giá tốt nhất thị trường.
              </p>
            </div>
            <ul className="feature-list">
              <li>
                <span aria-hidden="true">⚡</span>
                <div>
                  <strong>Tiết kiệm điện</strong>
                  <p>Công nghệ LED giảm đến 80% hóa đơn tiền điện.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">🛡️</span>
                <div>
                  <strong>Bảo hành dài hạn</strong>
                  <p>Tất cả sản phẩm được bảo hành chính hãng 24 tháng.</p>
                </div>
              </li>
              <li>
                <span aria-hidden="true">🚚</span>
                <div>
                  <strong>Giao hàng nhanh</strong>
                  <p>Giao hàng toàn quốc, nội thành nhận trong 24 giờ.</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer id="lien-he" className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="brand-text brand-text--footer">Đèn Việt</span>
            <p>Công ty TNHH Thiết bị chiếu sáng Đèn Việt</p>
          </div>
          <div className="footer-contact">
            <p>📞 Hotline: 1900 1234</p>
            <p>✉️ contact@denviet.vn</p>
            <p>📍 12 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh</p>
          </div>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Đèn Việt. Bảo lưu mọi quyền.
        </p>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </CartProvider>
  );
}

export default App;
