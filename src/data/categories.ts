import { unsplashPhoto } from './unsplash';

export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: '1',
    name: 'Stationery',
    image: unsplashPhoto('1654931800100-2ecf6eee7c64'),
  },
  {
    id: '2',
    name: 'Snacks',
    image: unsplashPhoto('1621939514649-280e2ee25f60'),
  },
  {
    id: '3',
    name: 'Study Gear',
    image: unsplashPhoto('1616400619175-5beda3a17896'),
  },
  {
    id: '4',
    name: 'Bottles & Mugs',
    image: unsplashPhoto('1625708458528-802ec79b1ed8'),
  },
  {
    id: '5',
    name: 'Room Essentials',
    image: unsplashPhoto('1555854877-bab0e564b8d5'),
  },
  {
    id: '6',
    name: 'Lab Supplies',
    image: unsplashPhoto('1617155093730-a8bf47be792d'),
  },
];
