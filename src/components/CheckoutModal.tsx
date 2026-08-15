import { useState, type FormEvent } from "react";
import { useCart } from "../cart/CartContext";
import { formatVnd } from "../utils/format";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { lines, subtotal, itemCount, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!open) {
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const id = "DV" + Date.now().toString().slice(-8);
    setOrderId(id);
    setPlaced(true);
    clearCart();
  }

  function handleClose() {
    setPlaced(false);
    setOrderId("");
    onClose();
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true">
      <div className="modal">
        <button
          type="button"
          className="icon-button modal-close"
          onClick={handleClose}
          aria-label="Đóng"
        >
          ✕
        </button>

        {placed ? (
          <div className="order-success" data-testid="order-success">
            <div className="order-success-mark" aria-hidden="true">
              ✅
            </div>
            <h2>Đặt hàng thành công!</h2>
            <p>
              Cảm ơn bạn đã mua sắm tại Đèn Việt. Mã đơn hàng của bạn là{" "}
              <strong>{orderId}</strong>. Nhân viên của chúng tôi sẽ liên hệ để
              xác nhận trong thời gian sớm nhất.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleClose}
            >
              Tiếp tục mua sắm
            </button>
          </div>
        ) : (
          <form className="checkout-form" onSubmit={handleSubmit}>
            <h2>Thông tin đặt hàng</h2>
            <p className="checkout-summary">
              {itemCount} sản phẩm · Tổng cộng{" "}
              <strong>{formatVnd(subtotal)}</strong>
            </p>

            <label>
              Họ và tên
              <input type="text" name="name" required placeholder="Nguyễn Văn A" />
            </label>
            <label>
              Số điện thoại
              <input
                type="tel"
                name="phone"
                required
                pattern="[0-9]{9,11}"
                placeholder="0901234567"
              />
            </label>
            <label>
              Địa chỉ giao hàng
              <input
                type="text"
                name="address"
                required
                placeholder="123 Đường Lê Lợi, Quận 1, TP.HCM"
              />
            </label>

            <ul className="checkout-lines">
              {lines.map((line) => (
                <li key={line.product.id}>
                  <span>
                    {line.product.name} × {line.quantity}
                  </span>
                  <span>{formatVnd(line.product.price * line.quantity)}</span>
                </li>
              ))}
            </ul>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              data-testid="place-order"
            >
              Xác nhận đặt hàng
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
