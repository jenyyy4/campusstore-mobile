export type Category = {
  id: string;
  name: string;
  image: string;
};

// 3D emoji artwork from Microsoft's open-source Fluent Emoji set (MIT licence).
const IMAGE_BASE = 'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main/assets';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: `${IMAGE_BASE}/Pencil/3D/pencil_3d.png`,
  },
  {
    id: '2',
    name: 'Snacks',
    image: `${IMAGE_BASE}/Doughnut/3D/doughnut_3d.png`,
  },
  {
    id: '3',
    name: 'Study Gear',
    image: `${IMAGE_BASE}/Books/3D/books_3d.png`,
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: `${IMAGE_BASE}/Cup%20with%20straw/3D/cup_with_straw_3d.png`,
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: `${IMAGE_BASE}/Bed/3D/bed_3d.png`,
  },
  {
    id: '6',
    name: 'Lab Supplies',
    image: `${IMAGE_BASE}/Test%20tube/3D/test_tube_3d.png`,
  },
];
