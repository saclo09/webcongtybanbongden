import { useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Category } from "../../types";

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  function reload() {
    setLoading(true);
    api
      .getCategories()
      .then(setCategories)
      .finally(() => setLoading(false));
  }

  useEffect(reload, []);

  async function handleAdd() {
    if (!newName.trim()) return;
    setError(null);
    try {
      await api.createCategory({ name: newName.trim() });
      setNewName("");
      reload();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleRename(id: string) {
    if (!editingName.trim()) return;
    try {
      await api.updateCategory(id, { name: editingName.trim() });
      setEditingId(null);
      reload();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete(c: Category) {
    if (!confirm(`Xoá danh mục "${c.name}"?`)) return;
    await api.deleteCategory(c.id);
    reload();
  }

  if (loading) return <p>Đang tải…</p>;

  return (
    <div>
      <div className="page-head">
        <h1>Danh mục ({categories.length})</h1>
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="panel">
        <div className="inline-add">
          <input
            placeholder="Tên danh mục mới…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          />
          <button className="btn btn-primary" onClick={handleAdd}>
            + Thêm
          </button>
        </div>

        <table className="data-table">
          <thead>
            <tr>
              <th>Tên danh mục</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {categories.map((c) => (
              <tr key={c.id}>
                <td>
                  {editingId === c.id ? (
                    <input
                      value={editingName}
                      autoFocus
                      onChange={(e) => setEditingName(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && handleRename(c.id)
                      }
                    />
                  ) : (
                    c.name
                  )}
                </td>
                <td className="cell-actions">
                  {editingId === c.id ? (
                    <>
                      <button
                        className="link"
                        onClick={() => handleRename(c.id)}
                      >
                        Lưu
                      </button>
                      <button
                        className="link"
                        onClick={() => setEditingId(null)}
                      >
                        Huỷ
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="link"
                        onClick={() => {
                          setEditingId(c.id);
                          setEditingName(c.name);
                        }}
                      >
                        Sửa
                      </button>
                      <button
                        className="link link-danger"
                        onClick={() => handleDelete(c)}
                      >
                        Xoá
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
