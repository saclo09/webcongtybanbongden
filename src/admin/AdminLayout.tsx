import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const links = [
  { to: "/admin", label: "Tổng quan", icon: "📊", end: true },
  { to: "/admin/products", label: "Sản phẩm", icon: "📦" },
  { to: "/admin/categories", label: "Danh mục", icon: "🏷️" },
  { to: "/admin/orders", label: "Đơn hàng", icon: "🧾" },
  { to: "/admin/settings", label: "Giao diện & Nội dung", icon: "🎨" },
  { to: "/admin/account", label: "Tài khoản", icon: "👤" },
];

export function AdminLayout() {
  const { username, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="admin-brand-mark">💡</span>
          <span>
            Đèn Việt
            <small>Quản trị</small>
          </span>
        </div>
        <nav className="admin-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                "admin-nav-link" + (isActive ? " is-active" : "")
              }
            >
              <span aria-hidden="true">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <a className="admin-view-site" href="/" target="_blank" rel="noreferrer">
          ↗ Xem cửa hàng
        </a>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div className="admin-user">
            Xin chào, <strong>{username}</strong>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              logout();
              navigate("/admin/login", { replace: true });
            }}
          >
            Đăng xuất
          </button>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
