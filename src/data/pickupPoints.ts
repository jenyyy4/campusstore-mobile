import { unsplashPhoto } from './unsplash';

export type PickupPoint = {
  id: string;
  name: string;
  location: string;
  hours: string;
  note: string;
  image: string;
};

export const pickupPoints: PickupPoint[] = [
  {
    id: 'main-store',
    name: 'Main Store',
    location: 'Student Activity Centre, ground floor',
    hours: 'Mon–Sat 8 AM – 10 PM · Sun 10 AM – 6 PM',
    note: 'Full catalogue',
    image: unsplashPhoto('1774878488110-a1da46f5dc5b'),
  },
  {
    id: 'library-kiosk',
    name: 'Library Kiosk',
    location: 'Central Library, entrance lobby',
    hours: 'Every day 9 AM – 11 PM',
    note: 'Stationery & snacks',
    image: unsplashPhoto('1564981797816-1043664bf78d'),
  },
  {
    id: 'hostel-counter',
    name: 'Hostel Block C Counter',
    location: 'Hostel Block C, reception',
    hours: 'Every day 6 PM – 11 PM',
    note: 'Evening pick-ups',
    image: unsplashPhoto('1790532487096-97b518eef180'),
  },
];
