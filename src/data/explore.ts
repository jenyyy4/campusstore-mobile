import { unsplashPhoto } from './unsplash';

export type Kit = {
  id: string;
  title: string;
  items: string[];
  categoryId: string; // the category the kit links to (a real Category.id)
  image: string;
};

export type Tip = {
  id: string;
  icon: string;
  title: string;
  body: string;
};

export const heroImage = unsplashPhoto('1758270704763-22072a90d3b6', 900);

export const kits: Kit[] = [
  {
    id: 'exam-week',
    title: 'Exam Week Kit',
    items: ['Ruled notebook', 'Gel pens', 'Sticky notes'],
    categoryId: '1',
    image: unsplashPhoto('1488190211105-8b0e65b80b4e', 500),
  },
  {
    id: 'late-night',
    title: 'Late-Night Study Kit',
    items: ['Masala noodles', 'Dark chocolate', 'Popcorn'],
    categoryId: '2',
    image: unsplashPhoto('1599490659213-e2b9527bd087', 500),
  },
  {
    id: 'hostel-move-in',
    title: 'Hostel Move-in Kit',
    items: ['Desk lamp', 'Extension board', 'Alarm clock'],
    categoryId: '5',
    image: unsplashPhoto('1761323612470-b8de857169e1', 500),
  },
  {
    id: 'stay-hydrated',
    title: 'Stay Hydrated Kit',
    items: ['Steel sipper', 'Coffee mug', 'Tea flask'],
    categoryId: '4',
    image: unsplashPhoto('1602143407151-7111542de6e8', 500),
  },
];

export const tips: Tip[] = [
  {
    id: 'rush-hours',
    icon: '⏰',
    title: 'Beat the rush',
    body: 'The Main Store is busiest between 12:30 and 2 PM. Drop by before your first lecture for a quick pick-up.',
  },
  {
    id: 'exam-season',
    icon: '📚',
    title: 'Exam season hours',
    body: 'During end-semester exams the Library Kiosk stays open until midnight.',
  },
  {
    id: 'refill',
    icon: '💧',
    title: 'Free water refills',
    body: 'Bring any bottle to the filtered-water stations beside every pick-up point.',
  },
  {
    id: 'lab-days',
    icon: '🥼',
    title: 'Lab days',
    body: 'Lab Supplies are being restocked. Check the category for new arrivals.',
  },
];
