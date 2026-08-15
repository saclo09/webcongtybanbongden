import { useCart } from "../cart/CartContext";
import { formatVnd } from "../utils/format";
import { effectivePrice } from "../utils/price";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { lines, subtotal, itemCount, setQuantity, removeFromCart } = useCart();

  return (
    <>
      <div
        className={"drawer-overlay" + (open ? " is-open" : "")}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={"cart-drawer" + (open ? " is-open" : "")}
        aria-hidden={!open}
        aria-label="Giỏ hàng"
      >
        <div className="cart-drawer-head">
          <h2>Giỏ hàng ({itemCount})</h2>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
          >
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <p className="cart-empty" data-testid="cart-empty">
            Giỏ hàng của bạn đang trống.
          </p>
        ) : (
          <ul className="cart-lines">
            {lines.map((line) => (
              <li key={line.product.id} className="cart-line">
                <span className="cart-line-thumb" aria-hidden="true">
                  {line.product.imageUrl ? (
                    <img src={line.product.imageUrl} alt="" />
                  ) : (
                    line.product.emoji
                  )}
                </span>
                <div className="cart-line-info">
                  <span className="cart-line-name">{line.product.name}</span>
                  <span className="cart-line-price">
                    {formatVnd(effectivePrice(line.product))}
                  </span>
                  <div className="qty-control">
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={`Giảm số lượng ${line.product.name}`}
                      onClick={() =>
                        setQuantity(line.product.id, line.quantity - 1)
                      }
                    >
                      −
                    </button>
                    <span
                      className="qty-value"
                      data-testid={`qty-${line.product.id}`}
                    >
                      {line.quantity}
                    </span>
                    <button
                      type="button"
                      className="icon-button"
                      aria-label={`Tăng số lượng ${line.product.name}`}
                      onClick={() =>
                        setQuantity(line.product.id, line.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-line-side">
                  <span className="cart-line-total">
                    {formatVnd(effectivePrice(line.product) * line.quantity)}
                  </span>
                  <button
                    type="button"
                    className="link-button"
                    onClick={() => removeFromCart(line.product.id)}
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-drawer-foot">
          <div className="cart-subtotal">
            <span>Tạm tính</span>
            <strong data-testid="cart-subtotal">{formatVnd(subtotal)}</strong>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block"
            disabled={lines.length === 0}
            onClick={onCheckout}
          >
            Thanh toán
          </button>
        </div>
      </aside>
    </>
  );
}
