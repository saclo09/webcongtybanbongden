import type { OrderStatus } from "../../types";

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  new: "Mới",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Hoàn thành",
  cancelled: "Đã huỷ",
};

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  "new",
  "confirmed",
  "shipping",
  "done",
  "cancelled",
];
