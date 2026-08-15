import { useState, type FormEvent } from "react";
import { useCart } from "../cart/CartContext";
import { api } from "../api/client";
import { formatVnd } from "../utils/format";
import { effectivePrice } from "../utils/price";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { lines, subtotal, itemCount, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  const [orderCode, setOrderCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  if (!open) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await api.placeOrder({
        customer: form,
        items: lines.map((l) => ({
          productId: l.product.id,
          quantity: l.quantity,
        })),
      });
      setOrderCode(res.code);
      setPlaced(true);
      clearCart();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleClose() {
    setPlaced(false);
    setOrderCode("");
    setError(null);
    setForm({ name: "", phone: "", address: "", note: "" });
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
              Cảm ơn bạn đã mua sắm. Mã đơn hàng của bạn là{" "}
              <strong>{orderCode}</strong>. Nhân viên của chúng tôi sẽ liên hệ để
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

            {error && <p className="form-error">{error}</p>}

            <label>
              Họ và tên
              <input
                type="text"
                required
                placeholder="Nguyễn Văn A"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </label>
            <label>
              Số điện thoại
              <input
                type="tel"
                required
                pattern="[0-9]{9,11}"
                placeholder="0901234567"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </label>
            <label>
              Địa chỉ giao hàng
              <input
                type="text"
                required
                placeholder="123 Đường Lê Lợi, Quận 1, TP.HCM"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
            </label>
            <label>
              Ghi chú (tuỳ chọn)
              <input
                type="text"
                placeholder="Giao giờ hành chính..."
                value={form.note}
                onChange={(e) => setForm({ ...form, note: e.target.value })}
              />
            </label>

            <ul className="checkout-lines">
              {lines.map((line) => (
                <li key={line.product.id}>
                  <span>
                    {line.product.name} × {line.quantity}
                  </span>
                  <span>
                    {formatVnd(effectivePrice(line.product) * line.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              data-testid="place-order"
              disabled={submitting}
            >
              {submitting ? "Đang xử lý..." : "Xác nhận đặt hàng"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
