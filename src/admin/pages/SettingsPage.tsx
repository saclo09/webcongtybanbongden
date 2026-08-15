import { useEffect, useState } from "react";
import { api } from "../../api/client";
import type { Feature, HeroStat, SiteSettings } from "../../types";

function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export function SettingsPage() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getSettings().then(setSettings);
  }, []);

  if (!settings) return <p>Đang tải…</p>;

  const s = settings;
  const update = (patch: Partial<SiteSettings>) =>
    setSettings({ ...s, ...patch });

  async function handleSave() {
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const saved = await api.updateSettings(s);
      setSettings(saved);
      setMessage("Đã lưu thay đổi. Cửa hàng sẽ hiển thị nội dung mới.");
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  async function handleReset() {
    if (!confirm("Khôi phục toàn bộ nội dung về mặc định?")) return;
    const reset = await api.resetSettings();
    setSettings(reset);
    setMessage("Đã khôi phục nội dung mặc định.");
  }

  return (
    <div>
      <div className="page-head">
        <h1>Giao diện & Nội dung</h1>
        <div className="page-head-actions">
          <button className="btn btn-ghost" onClick={handleReset}>
            Khôi phục mặc định
          </button>
          <button
            className="btn btn-primary"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Đang lưu…" : "Lưu tất cả"}
          </button>
        </div>
      </div>

      {message && <p className="form-success">{message}</p>}
      {error && <p className="form-error">{error}</p>}

      {/* Brand */}
      <section className="panel">
        <h2>Thương hiệu</h2>
        <div className="form-grid">
          <label>
            Tên công ty
            <input
              value={s.brand.name}
              onChange={(e) =>
                update({ brand: { ...s.brand, name: e.target.value } })
              }
            />
          </label>
          <label>
            Khẩu hiệu (tagline)
            <input
              value={s.brand.tagline}
              onChange={(e) =>
                update({ brand: { ...s.brand, tagline: e.target.value } })
              }
            />
          </label>
          <label>
            Logo (emoji)
            <input
              value={s.brand.logoEmoji}
              onChange={(e) =>
                update({ brand: { ...s.brand, logoEmoji: e.target.value } })
              }
            />
          </label>
          <label>
            Màu chủ đạo
            <input
              type="color"
              value={s.brand.primaryColor}
              onChange={(e) =>
                update({ brand: { ...s.brand, primaryColor: e.target.value } })
              }
            />
          </label>
          <label>
            Màu nền tối (accent)
            <input
              type="color"
              value={s.brand.accentColor}
              onChange={(e) =>
                update({ brand: { ...s.brand, accentColor: e.target.value } })
              }
            />
          </label>
        </div>
      </section>

      {/* Announcement */}
      <section className="panel">
        <h2>Thanh thông báo</h2>
        <div className="form-grid">
          <label className="checkbox col-2">
            <input
              type="checkbox"
              checked={s.announcement.enabled}
              onChange={(e) =>
                update({
                  announcement: { ...s.announcement, enabled: e.target.checked },
                })
              }
            />
            Hiển thị thanh thông báo trên cùng
          </label>
          <label className="col-2">
            Nội dung thông báo
            <input
              value={s.announcement.text}
              onChange={(e) =>
                update({
                  announcement: { ...s.announcement, text: e.target.value },
                })
              }
            />
          </label>
        </div>
      </section>

      {/* Hero */}
      <section className="panel">
        <h2>Khu vực Hero (đầu trang)</h2>
        <div className="form-grid">
          <label className="col-2">
            Dòng nhỏ phía trên (eyebrow)
            <input
              value={s.hero.eyebrow}
              onChange={(e) =>
                update({ hero: { ...s.hero, eyebrow: e.target.value } })
              }
            />
          </label>
          <label className="col-2">
            Tiêu đề lớn
            <textarea
              rows={2}
              value={s.hero.title}
              onChange={(e) =>
                update({ hero: { ...s.hero, title: e.target.value } })
              }
            />
          </label>
          <label className="col-2">
            Mô tả
            <textarea
              rows={2}
              value={s.hero.lead}
              onChange={(e) =>
                update({ hero: { ...s.hero, lead: e.target.value } })
              }
            />
          </label>
          <label>
            Nút chính
            <input
              value={s.hero.primaryCta}
              onChange={(e) =>
                update({ hero: { ...s.hero, primaryCta: e.target.value } })
              }
            />
          </label>
          <label>
            Nút phụ
            <input
              value={s.hero.secondaryCta}
              onChange={(e) =>
                update({ hero: { ...s.hero, secondaryCta: e.target.value } })
              }
            />
          </label>
          <label>
            Emoji bóng đèn
            <input
              value={s.hero.bulbEmoji}
              onChange={(e) =>
                update({ hero: { ...s.hero, bulbEmoji: e.target.value } })
              }
            />
          </label>
        </div>

        <h3 className="subhead">Thống kê nổi bật</h3>
        {s.hero.stats.map((stat, i) => (
          <div key={stat.id} className="repeat-row">
            <input
              placeholder="Giá trị (10+)"
              value={stat.value}
              onChange={(e) => {
                const stats = [...s.hero.stats];
                stats[i] = { ...stat, value: e.target.value };
                update({ hero: { ...s.hero, stats } });
              }}
            />
            <input
              placeholder="Nhãn (năm kinh nghiệm)"
              value={stat.label}
              onChange={(e) => {
                const stats = [...s.hero.stats];
                stats[i] = { ...stat, label: e.target.value };
                update({ hero: { ...s.hero, stats } });
              }}
            />
            <button
              className="link link-danger"
              onClick={() =>
                update({
                  hero: {
                    ...s.hero,
                    stats: s.hero.stats.filter((x) => x.id !== stat.id),
                  },
                })
              }
            >
              Xoá
            </button>
          </div>
        ))}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() =>
            update({
              hero: {
                ...s.hero,
                stats: [
                  ...s.hero.stats,
                  { id: uid(), value: "", label: "" } as HeroStat,
                ],
              },
            })
          }
        >
          + Thêm thống kê
        </button>
      </section>

      {/* About */}
      <section className="panel">
        <h2>Phần giới thiệu</h2>
        <div className="form-grid">
          <label className="col-2">
            Tiêu đề
            <input
              value={s.about.heading}
              onChange={(e) =>
                update({ about: { ...s.about, heading: e.target.value } })
              }
            />
          </label>
          <label className="col-2">
            Mô tả
            <textarea
              rows={2}
              value={s.about.description}
              onChange={(e) =>
                update({ about: { ...s.about, description: e.target.value } })
              }
            />
          </label>
        </div>

        <h3 className="subhead">Điểm nổi bật (features)</h3>
        {s.about.features.map((f, i) => (
          <div key={f.id} className="repeat-row repeat-row-3">
            <input
              className="icon-input"
              placeholder="⚡"
              value={f.icon}
              onChange={(e) => {
                const features = [...s.about.features];
                features[i] = { ...f, icon: e.target.value };
                update({ about: { ...s.about, features } });
              }}
            />
            <input
              placeholder="Tiêu đề"
              value={f.title}
              onChange={(e) => {
                const features = [...s.about.features];
                features[i] = { ...f, title: e.target.value };
                update({ about: { ...s.about, features } });
              }}
            />
            <input
              placeholder="Mô tả ngắn"
              value={f.text}
              onChange={(e) => {
                const features = [...s.about.features];
                features[i] = { ...f, text: e.target.value };
                update({ about: { ...s.about, features } });
              }}
            />
            <button
              className="link link-danger"
              onClick={() =>
                update({
                  about: {
                    ...s.about,
                    features: s.about.features.filter((x) => x.id !== f.id),
                  },
                })
              }
            >
              Xoá
            </button>
          </div>
        ))}
        <button
          className="btn btn-ghost btn-sm"
          onClick={() =>
            update({
              about: {
                ...s.about,
                features: [
                  ...s.about.features,
                  { id: uid(), icon: "✨", title: "", text: "" } as Feature,
                ],
              },
            })
          }
        >
          + Thêm điểm nổi bật
        </button>
      </section>

      {/* Contact */}
      <section className="panel">
        <h2>Thông tin liên hệ (chân trang)</h2>
        <div className="form-grid">
          <label className="col-2">
            Tên pháp lý công ty
            <input
              value={s.contact.companyName}
              onChange={(e) =>
                update({ contact: { ...s.contact, companyName: e.target.value } })
              }
            />
          </label>
          <label>
            Hotline
            <input
              value={s.contact.hotline}
              onChange={(e) =>
                update({ contact: { ...s.contact, hotline: e.target.value } })
              }
            />
          </label>
          <label>
            Email
            <input
              value={s.contact.email}
              onChange={(e) =>
                update({ contact: { ...s.contact, email: e.target.value } })
              }
            />
          </label>
          <label className="col-2">
            Địa chỉ
            <input
              value={s.contact.address}
              onChange={(e) =>
                update({ contact: { ...s.contact, address: e.target.value } })
              }
            />
          </label>
        </div>
      </section>
    </div>
  );
}
