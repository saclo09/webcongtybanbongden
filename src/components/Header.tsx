import { useCart } from "../cart/CartContext";

interface HeaderProps {
  onOpenCart: () => void;
}

export function Header({ onOpenCart }: HeaderProps) {
  const { itemCount } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            💡
          </span>
          <span className="brand-text">
            Đèn Việt
            <small>Bóng đèn &amp; Thiết bị chiếu sáng</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Điều hướng chính">
          <a href="#san-pham">Sản phẩm</a>
          <a href="#gioi-thieu">Giới thiệu</a>
          <a href="#lien-he">Liên hệ</a>
        </nav>

        <button
          type="button"
          className="cart-button"
          onClick={onOpenCart}
          aria-label={`Mở giỏ hàng, ${itemCount} sản phẩm`}
        >
          🛒 Giỏ hàng
          {itemCount > 0 && (
            <span className="cart-badge" data-testid="cart-badge">
              {itemCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
