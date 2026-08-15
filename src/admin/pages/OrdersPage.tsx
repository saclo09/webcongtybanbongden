import { Fragment, useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Order, OrderStatus } from "../../types";
import { formatVnd } from "../../utils/format";
import { ORDER_STATUS_LABELS, ORDER_STATUS_OPTIONS } from "./orderStatus";

export function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  function reload() {
    setLoading(true);
    api
      .getOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }

  useEffect(reload, []);

  async function changeStatus(o: Order, status: OrderStatus) {
    await api.updateOrderStatus(o.id, status);
    reload();
  }

  async function handleDelete(o: Order) {
    if (!confirm(`Xoá đơn hàng ${o.code}?`)) return;
    await api.deleteOrder(o.id);
    reload();
  }

  if (loading) return <p>Đang tải…</p>;

  return (
    <div>
      <div className="page-head">
        <h1>Đơn hàng ({orders.length})</h1>
      </div>

      {orders.length === 0 ? (
        <div className="panel">
          <p className="empty-note">Chưa có đơn hàng nào.</p>
        </div>
      ) : (
        <div className="panel">
          <table className="data-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>SĐT</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <Fragment key={o.id}>
                  <tr>
                    <td>
                      <button
                        className="link"
                        onClick={() =>
                          setExpanded(expanded === o.id ? null : o.id)
                        }
                      >
                        <code>{o.code}</code>
                      </button>
                    </td>
                    <td>{o.customer.name}</td>
                    <td>{o.customer.phone}</td>
                    <td>{formatVnd(o.total)}</td>
                    <td>
                      <select
                        className={`status-select badge-${o.status}`}
                        value={o.status}
                        onChange={(e) =>
                          changeStatus(o, e.target.value as OrderStatus)
                        }
                      >
                        {ORDER_STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {ORDER_STATUS_LABELS[s]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="cell-actions">
                      <button
                        className="link link-danger"
                        onClick={() => handleDelete(o)}
                      >
                        Xoá
                      </button>
                    </td>
                  </tr>
                  {expanded === o.id && (
                    <tr className="detail-row">
                      <td colSpan={6}>
                        <div className="order-detail">
                          <div>
                            <strong>Địa chỉ:</strong> {o.customer.address}
                            {o.customer.note && (
                              <>
                                <br />
                                <strong>Ghi chú:</strong> {o.customer.note}
                              </>
                            )}
                            <br />
                            <strong>Ngày đặt:</strong>{" "}
                            {new Date(o.createdAt).toLocaleString("vi-VN")}
                          </div>
                          <table className="mini-table">
                            <tbody>
                              {o.items.map((it) => (
                                <tr key={it.productId}>
                                  <td>{it.name}</td>
                                  <td>× {it.quantity}</td>
                                  <td>{formatVnd(it.lineTotal)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
