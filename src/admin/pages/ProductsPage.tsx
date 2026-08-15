import { useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Category, Product } from "../../types";
import { formatVnd } from "../../utils/format";

const emptyForm = {
  name: "",
  category: "",
  price: "",
  salePrice: "",
  wattage: "",
  lumens: "",
  colorTemp: "",
  emoji: "💡",
  imageUrl: "",
  stock: "",
  featured: false,
  visible: true,
  description: "",
};

type FormState = typeof emptyForm;

export function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  function reload() {
    setLoading(true);
    Promise.all([api.getAllProducts(), api.getCategories()])
      .then(([p, c]) => {
        setProducts(p);
        setCategories(c);
      })
      .finally(() => setLoading(false));
  }

  useEffect(reload, []);

  function openCreate() {
    setEditing(null);
    setForm({ ...emptyForm, category: categories[0]?.name ?? "" });
    setError(null);
    setShowForm(true);
  }

  function openEdit(p: Product) {
    setEditing(p);
    setForm({
      name: p.name,
      category: p.category,
      price: String(p.price),
      salePrice: p.salePrice != null ? String(p.salePrice) : "",
      wattage: String(p.wattage),
      lumens: String(p.lumens),
      colorTemp: p.colorTemp,
      emoji: p.emoji,
      imageUrl: p.imageUrl,
      stock: String(p.stock),
      featured: p.featured,
      visible: p.visible,
      description: p.description,
    });
    setError(null);
    setShowForm(true);
  }

  async function handleSave() {
    setSaving(true);
    setError(null);
    const payload = {
      name: form.name,
      category: form.category,
      price: Number(form.price) || 0,
      salePrice: form.salePrice === "" ? null : Number(form.salePrice),
      wattage: Number(form.wattage) || 0,
      lumens: Number(form.lumens) || 0,
      colorTemp: form.colorTemp,
      emoji: form.emoji,
      imageUrl: form.imageUrl,
      stock: Number(form.stock) || 0,
      featured: form.featured,
      visible: form.visible,
      description: form.description,
    };
    try {
      if (editing) {
        await api.updateProduct(editing.id, payload);
      } else {
        await api.createProduct(payload);
      }
      setShowForm(false);
      reload();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(p: Product) {
    if (!confirm(`Xoá sản phẩm "${p.name}"?`)) return;
    await api.deleteProduct(p.id);
    reload();
  }

  async function toggleVisible(p: Product) {
    await api.updateProduct(p.id, { visible: !p.visible });
    reload();
  }

  if (loading) return <p>Đang tải…</p>;

  return (
    <div>
      <div className="page-head">
        <h1>Sản phẩm ({products.length})</h1>
        <button className="btn btn-primary" onClick={openCreate}>
          + Thêm sản phẩm
        </button>
      </div>

      <div className="panel">
        <table className="data-table">
          <thead>
            <tr>
              <th></th>
              <th>Tên</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Kho</th>
              <th>Hiển thị</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td className="cell-thumb">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt="" />
                  ) : (
                    <span>{p.emoji}</span>
                  )}
                </td>
                <td>
                  <strong>{p.name}</strong>
                  {p.featured && <span className="tag">Nổi bật</span>}
                </td>
                <td>{p.category}</td>
                <td>
                  {p.salePrice != null && p.salePrice > 0 ? (
                    <>
                      <s className="muted">{formatVnd(p.price)}</s>{" "}
                      {formatVnd(p.salePrice)}
                    </>
                  ) : (
                    formatVnd(p.price)
                  )}
                </td>
                <td>{p.stock}</td>
                <td>
                  <button
                    className={"toggle" + (p.visible ? " on" : "")}
                    onClick={() => toggleVisible(p)}
                    aria-label="Bật/tắt hiển thị"
                  >
                    {p.visible ? "Đang hiện" : "Đang ẩn"}
                  </button>
                </td>
                <td className="cell-actions">
                  <button className="link" onClick={() => openEdit(p)}>
                    Sửa
                  </button>
                  <button
                    className="link link-danger"
                    onClick={() => handleDelete(p)}
                  >
                    Xoá
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal modal-wide">
            <button
              className="icon-button modal-close"
              onClick={() => setShowForm(false)}
              aria-label="Đóng"
            >
              ✕
            </button>
            <h2>{editing ? "Sửa sản phẩm" : "Thêm sản phẩm"}</h2>
            {error && <p className="form-error">{error}</p>}

            <div className="form-grid">
              <label className="col-2">
                Tên sản phẩm *
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </label>
              <label>
                Danh mục
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                >
                  <option value="">— Chọn —</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Emoji / biểu tượng
                <input
                  value={form.emoji}
                  onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                />
              </label>
              <label>
                Giá (₫) *
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
              <label>
                Giá khuyến mãi (₫)
                <input
                  type="number"
                  value={form.salePrice}
                  placeholder="Để trống nếu không giảm"
                  onChange={(e) =>
                    setForm({ ...form, salePrice: e.target.value })
                  }
                />
              </label>
              <label>
                Tồn kho
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                />
              </label>
              <label>
                Công suất (W)
                <input
                  type="number"
                  value={form.wattage}
                  onChange={(e) =>
                    setForm({ ...form, wattage: e.target.value })
                  }
                />
              </label>
              <label>
                Quang thông (lumen)
                <input
                  type="number"
                  value={form.lumens}
                  onChange={(e) => setForm({ ...form, lumens: e.target.value })}
                />
              </label>
              <label>
                Nhiệt độ màu
                <input
                  value={form.colorTemp}
                  placeholder="Trắng ấm 3000K"
                  onChange={(e) =>
                    setForm({ ...form, colorTemp: e.target.value })
                  }
                />
              </label>
              <label className="col-2">
                Ảnh (URL, tuỳ chọn)
                <input
                  value={form.imageUrl}
                  placeholder="https://…"
                  onChange={(e) =>
                    setForm({ ...form, imageUrl: e.target.value })
                  }
                />
              </label>
              <label className="col-2">
                Mô tả
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                />
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                />
                Sản phẩm nổi bật
              </label>
              <label className="checkbox">
                <input
                  type="checkbox"
                  checked={form.visible}
                  onChange={(e) =>
                    setForm({ ...form, visible: e.target.checked })
                  }
                />
                Hiển thị trên cửa hàng
              </label>
            </div>

            <div className="modal-actions">
              <button
                className="btn btn-ghost"
                onClick={() => setShowForm(false)}
              >
                Huỷ
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSave}
                disabled={saving}
              >
                {saving ? "Đang lưu…" : "Lưu"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
