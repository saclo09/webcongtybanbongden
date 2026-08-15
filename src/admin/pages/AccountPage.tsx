import { useState } from "react";
import { api } from "../../api/client";
import { useAuth } from "../AuthContext";

export function AccountPage() {
  const { username, setSession } = useAuth();
  const [newUsername, setNewUsername] = useState(username ?? "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setError(null);
    setMessage(null);
    if (newPassword && newPassword !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return;
    }
    setSaving(true);
    try {
      const res = await api.updateAccount({
        username: newUsername,
        currentPassword: newPassword ? currentPassword : undefined,
        newPassword: newPassword || undefined,
      });
      setSession(res.token, res.user.username);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage("Đã cập nhật tài khoản.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <div className="page-head">
        <h1>Tài khoản quản trị</h1>
      </div>

      {message && <p className="form-success">{message}</p>}
      {error && <p className="form-error">{error}</p>}

      <section className="panel panel-narrow">
        <div className="form-grid">
          <label className="col-2">
            Tên đăng nhập
            <input
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
            />
          </label>

          <hr className="col-2 divider" />

          <p className="col-2 muted">
            Để đổi mật khẩu, nhập mật khẩu hiện tại và mật khẩu mới. Bỏ trống nếu
            chỉ đổi tên đăng nhập.
          </p>

          <label className="col-2">
            Mật khẩu hiện tại
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </label>
          <label>
            Mật khẩu mới
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </label>
          <label>
            Xác nhận mật khẩu mới
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </label>
        </div>

        <div className="modal-actions">
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Đang lưu…" : "Cập nhật"}
          </button>
        </div>
      </section>
    </div>
  );
}
