export type Product = {
  id: string;
  categoryId: string; // must match a Category.id in categories.ts
  name: string;
  price: number; // numeric rupees; the ₹ symbol is added in the UI
  quantity: string; // pack size shown to the student
  image: string;
};

// 3D emoji artwork from Microsoft's open-source Fluent Emoji set (MIT licence).
const IMAGE_BASE = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets';

// Note: category '6' (Lab Supplies) intentionally has no products yet,
// so its screen shows the "valid but empty" state.
export const products: Product[] = [
  // 1 — Stationery
  {
    id: 'p1',
    categoryId: '1',
    name: 'A5 Ruled Notebook (Spiral, 200 pages)',
    price: 85,
    quantity: '1 notebook',
    image: `${IMAGE_BASE}/Notebook/3D/notebook_3d.png`,
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Gel Pens – Blue & Black',
    price: 60,
    quantity: 'Pack of 5',
    image: `${IMAGE_BASE}/Pen/3D/pen_3d.png`,
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Pastel Sticky Notes',
    price: 45,
    quantity: '4 pads × 100 sheets',
    image: `${IMAGE_BASE}/Memo/3D/memo_3d.png`,
  },

  // 2 — Snacks
  {
    id: 'p4',
    categoryId: '2',
    name: 'Late-Night Masala Noodles',
    price: 30,
    quantity: '1 cup (70 g)',
    image: `${IMAGE_BASE}/Steaming%20bowl/3D/steaming_bowl_3d.png`,
  },
  {
    id: 'p5',
    categoryId: '2',
    name: 'Dark Chocolate Bar',
    price: 50,
    quantity: '40 g',
    image: `${IMAGE_BASE}/Chocolate%20bar/3D/chocolate_bar_3d.png`,
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Butter Popcorn',
    price: 40,
    quantity: '60 g pack',
    image: `${IMAGE_BASE}/Popcorn/3D/popcorn_3d.png`,
  },

  // 3 — Study Gear
  {
    id: 'p7',
    categoryId: '3',
    name: 'Wired Earphones with Mic',
    price: 349,
    quantity: '1 pair',
    image: `${IMAGE_BASE}/Headphone/3D/headphone_3d.png`,
  },
  {
    id: 'p8',
    categoryId: '3',
    name: 'Padded Laptop Sleeve 15"',
    price: 599,
    quantity: '1 sleeve',
    image: `${IMAGE_BASE}/Laptop/3D/laptop_3d.png`,
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'Geometry Box with Set Squares',
    price: 120,
    quantity: '1 box (9 tools)',
    image: `${IMAGE_BASE}/Triangular%20ruler/3D/triangular_ruler_3d.png`,
  },

  // 4 — Bottles & Mugs
  {
    id: 'p10',
    categoryId: '4',
    name: 'Steel Sipper Bottle',
    price: 299,
    quantity: '750 ml',
    image: `${IMAGE_BASE}/Potable%20water/3D/potable_water_3d.png`,
  },
  {
    id: 'p11',
    categoryId: '4',
    name: 'Ceramic Coffee Mug',
    price: 180,
    quantity: '350 ml',
    image: `${IMAGE_BASE}/Hot%20beverage/3D/hot_beverage_3d.png`,
  },
  {
    id: 'p12',
    categoryId: '4',
    name: 'Insulated Tea Flask',
    price: 449,
    quantity: '500 ml',
    image: `${IMAGE_BASE}/Teapot/3D/teapot_3d.png`,
  },

  // 5 — Room Essentials
  {
    id: 'p13',
    categoryId: '5',
    name: 'LED Desk Lamp',
    price: 499,
    quantity: '1 lamp',
    image: `${IMAGE_BASE}/Light%20bulb/3D/light_bulb_3d.png`,
  },
  {
    id: 'p14',
    categoryId: '5',
    name: '4-Socket Extension Board',
    price: 399,
    quantity: '1.5 m cord',
    image: `${IMAGE_BASE}/Electric%20plug/3D/electric_plug_3d.png`,
  },
  {
    id: 'p15',
    categoryId: '5',
    name: 'Twin-Bell Alarm Clock',
    price: 249,
    quantity: '1 clock',
    image: `${IMAGE_BASE}/Alarm%20clock/3D/alarm_clock_3d.png`,
  },
];
