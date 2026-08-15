function darken(hex: string, amount = 0.15): string {
  const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
  if (!m) return hex;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(parseInt(m[1], 16) * (1 - amount));
  const g = clamp(parseInt(m[2], 16) * (1 - amount));
  const b = clamp(parseInt(m[3], 16) * (1 - amount));
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
}

export function applyTheme(primary: string, accent: string) {
  const root = document.documentElement;
  if (primary) {
    root.style.setProperty("--primary", primary);
    root.style.setProperty("--primary-dark", darken(primary, 0.18));
  }
  if (accent) {
    root.style.setProperty("--accent", accent);
  }
}
