import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api/client";
import type { Order, Product } from "../../types";
import { formatVnd } from "../../utils/format";
import { ORDER_STATUS_LABELS } from "./orderStatus";

export function DashboardPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getOrders(), api.getAllProducts()])
      .then(([o, p]) => {
        setOrders(o);
        setProducts(p);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Đang tải…</p>;
  }

  const revenue = orders
    .filter((o) => o.status !== "cancelled")
    .reduce((sum, o) => sum + o.total, 0);
  const newOrders = orders.filter((o) => o.status === "new").length;

  const cards = [
    { label: "Sản phẩm", value: products.length, icon: "📦" },
    { label: "Đơn hàng", value: orders.length, icon: "🧾" },
    { label: "Đơn mới", value: newOrders, icon: "🔔" },
    { label: "Doanh thu", value: formatVnd(revenue), icon: "💰" },
  ];

  return (
    <div>
      <div className="page-head">
        <h1>Tổng quan</h1>
      </div>

      <div className="stat-cards">
        {cards.map((c) => (
          <div key={c.label} className="stat-card">
            <span className="stat-icon" aria-hidden="true">
              {c.icon}
            </span>
            <div>
              <div className="stat-value">{c.value}</div>
              <div className="stat-label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="panel">
        <div className="panel-head">
          <h2>Đơn hàng gần đây</h2>
          <Link to="/admin/orders" className="link">
            Xem tất cả →
          </Link>
        </div>
        {orders.length === 0 ? (
          <p className="empty-note">Chưa có đơn hàng nào.</p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 5).map((o) => (
                <tr key={o.id}>
                  <td>
                    <code>{o.code}</code>
                  </td>
                  <td>{o.customer.name}</td>
                  <td>{formatVnd(o.total)}</td>
                  <td>
                    <span className={`badge badge-${o.status}`}>
                      {ORDER_STATUS_LABELS[o.status]}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
