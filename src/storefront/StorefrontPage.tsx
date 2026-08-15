import { useEffect, useState } from "react";
import { CartProvider } from "../cart/CartContext";
import { useStorefront } from "../store/StorefrontContext";
import { Header } from "../components/Header";
import { ProductGrid } from "../components/ProductGrid";
import { CartDrawer } from "../components/CartDrawer";
import { CheckoutModal } from "../components/CheckoutModal";
import { applyTheme } from "../utils/theme";

export function StorefrontPage() {
  const { settings, products, categories, loading, error } = useStorefront();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  useEffect(() => {
    if (settings) {
      applyTheme(settings.brand.primaryColor, settings.brand.accentColor);
      document.title = `${settings.brand.name} — ${settings.brand.tagline}`;
    }
  }, [settings]);

  if (loading) {
    return <div className="page-loading">Đang tải cửa hàng…</div>;
  }
  if (error || !settings) {
    return (
      <div className="page-loading">
        Không thể tải dữ liệu cửa hàng. {error}
      </div>
    );
  }

  const { brand, announcement, hero, about, contact } = settings;

  return (
    <CartProvider>
      <a id="top" />
      {announcement.enabled && announcement.text && (
        <div className="announcement-bar">{announcement.text}</div>
      )}
      <Header brand={brand} onOpenCart={() => setCartOpen(true)} />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text">
              {hero.eyebrow && <p className="hero-eyebrow">{hero.eyebrow}</p>}
              <h1>{hero.title}</h1>
              {hero.lead && <p className="hero-lead">{hero.lead}</p>}
              <div className="hero-actions">
                {hero.primaryCta && (
                  <a className="btn btn-primary" href="#san-pham">
                    {hero.primaryCta}
                  </a>
                )}
                {hero.secondaryCta && (
                  <a className="btn btn-ghost" href="#gioi-thieu">
                    {hero.secondaryCta}
                  </a>
                )}
              </div>
              {hero.stats.length > 0 && (
                <ul className="hero-stats">
                  {hero.stats.map((stat) => (
                    <li key={stat.id}>
                      <strong>{stat.value}</strong> {stat.label}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="hero-art" aria-hidden="true">
              <span className="hero-bulb">{hero.bulbEmoji}</span>
            </div>
          </div>
        </section>

        <ProductGrid products={products} categories={categories} />

        <section id="gioi-thieu" className="section section-alt">
          <div className="container about-grid">
            <div>
              <h2>{about.heading}</h2>
              <p>{about.description}</p>
            </div>
            <ul className="feature-list">
              {about.features.map((feature) => (
                <li key={feature.id}>
                  <span aria-hidden="true">{feature.icon}</span>
                  <div>
                    <strong>{feature.title}</strong>
                    <p>{feature.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="lien-he" className="site-footer">
        <div className="container footer-inner">
          <div>
            <span className="brand-text brand-text--footer">{brand.name}</span>
            <p>{contact.companyName}</p>
          </div>
          <div className="footer-contact">
            {contact.hotline && <p>📞 Hotline: {contact.hotline}</p>}
            {contact.email && <p>✉️ {contact.email}</p>}
            {contact.address && <p>📍 {contact.address}</p>}
          </div>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} {brand.name}. Bảo lưu mọi quyền.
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
