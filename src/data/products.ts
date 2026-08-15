import type { Product } from "../types";

export const products: Product[] = [
  {
    id: "led-bulb-9w",
    name: "Bóng đèn LED Bulb 9W",
    category: "Đèn LED",
    price: 45000,
    wattage: 9,
    lumens: 900,
    colorTemp: "Trắng ấm 3000K",
    emoji: "💡",
    description:
      "Bóng đèn LED tiết kiệm điện, ánh sáng dịu nhẹ, phù hợp phòng khách và phòng ngủ.",
  },
  {
    id: "led-bulb-15w",
    name: "Bóng đèn LED Bulb 15W",
    category: "Đèn LED",
    price: 68000,
    wattage: 15,
    lumens: 1500,
    colorTemp: "Trắng sáng 6500K",
    emoji: "🔆",
    description:
      "Công suất lớn, ánh sáng trắng sáng cho nhà bếp, nhà xưởng và khu vực cần độ sáng cao.",
  },
  {
    id: "led-tube-t8-18w",
    name: "Đèn tuýp LED T8 1m2 18W",
    category: "Đèn tuýp",
    price: 89000,
    wattage: 18,
    lumens: 1800,
    colorTemp: "Trắng trung tính 4000K",
    emoji: "📏",
    description:
      "Đèn tuýp LED thay thế bóng huỳnh quang truyền thống, độ bền cao, ít hao điện.",
  },
  {
    id: "led-panel-40w",
    name: "Đèn LED Panel âm trần 40W",
    category: "Đèn âm trần",
    price: 265000,
    wattage: 40,
    lumens: 3600,
    colorTemp: "Trắng sáng 6500K",
    emoji: "🟦",
    description:
      "Đèn panel 600x600 lắp âm trần cho văn phòng, ánh sáng đều, không chói mắt.",
  },
  {
    id: "led-downlight-7w",
    name: "Đèn LED Downlight âm trần 7W",
    category: "Đèn âm trần",
    price: 55000,
    wattage: 7,
    lumens: 700,
    colorTemp: "Vàng ấm 2700K",
    emoji: "⚪",
    description:
      "Đèn downlight nhỏ gọn, ánh sáng vàng ấm tạo không gian sang trọng, ấm cúng.",
  },
  {
    id: "led-spotlight-12w",
    name: "Đèn LED Spotlight rọi ray 12W",
    category: "Đèn trang trí",
    price: 120000,
    wattage: 12,
    lumens: 1050,
    colorTemp: "Trung tính 4000K",
    emoji: "🎯",
    description:
      "Đèn rọi ray chiếu điểm cho showroom, cửa hàng, làm nổi bật sản phẩm trưng bày.",
  },
  {
    id: "led-flood-50w",
    name: "Đèn pha LED ngoài trời 50W",
    category: "Đèn ngoài trời",
    price: 320000,
    wattage: 50,
    lumens: 4500,
    colorTemp: "Trắng sáng 6500K",
    emoji: "🏗️",
    description:
      "Đèn pha chống nước IP66, chiếu sáng sân vườn, biển hiệu và khu vực ngoài trời.",
  },
  {
    id: "led-filament-4w",
    name: "Bóng đèn LED Edison Filament 4W",
    category: "Đèn trang trí",
    price: 78000,
    wattage: 4,
    lumens: 400,
    colorTemp: "Vàng cổ điển 2200K",
    emoji: "🕯️",
    description:
      "Bóng đèn dây tóc LED phong cách cổ điển, trang trí quán cà phê, nhà hàng.",
  },
];

export const categories: string[] = [
  "Tất cả",
  ...Array.from(new Set(products.map((p) => p.category))),
];
