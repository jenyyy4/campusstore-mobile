# CampusStore 🎒

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is built with **Expo + React Native + TypeScript + Expo Router** and uses only local mock data.

> It is a browsing interface only: there is no checkout, cart, login or backend. The ADD button shows a placeholder alert.

## Milestone status

| Tag            | Milestone | Status |
| -------------- | --------- | ------ |
| `assignment-1` | Static CampusStore Home shell | ✅ |
| `assignment-2` | Controlled search + reusable category grid | ✅ |
| `assignment-3` | Stack + Tabs + dynamic category detail screen | ✅ |
| `assignment-4` | Typed products + category filtering + reusable ProductCard | ✅ |
| `assignment-5` | FlatList catalog + empty/invalid states + final polish | ✅ |

To see the code exactly as it was at a milestone: `git checkout assignment-2` (go back with `git checkout main`).

## Run the app

Requirements: Node.js 20+ and the **Expo Go** app on your phone.

```bash
npm install
npx expo start
```

- **Phone:** keep the phone on the same Wi‑Fi as your laptop and scan the QR code in the terminal. On Android, scan it with Expo Go; on iPhone, use the Camera app. If your network blocks this, run `npx expo start --tunnel`.
- **Android emulator:** press `a` · **iOS simulator (macOS):** press `i` · **Web:** press `w`.
- Press `r` in the terminal to reload the app.

Checks: `npx tsc --noEmit` (types) and `npx expo lint` (lint).

## Navigation flow

```text
Root Stack  (src/app/_layout.tsx)
├── (tabs)  — native tab bar, header hidden   (src/app/(tabs)/_layout.tsx)
│   ├── Home      /          search + category grid
│   └── Explore   /explore   hero banner, kit carousel (→ category), campus tips
└── category/[id]            pushed on top of the tabs
        /category/1 … /category/5  → 2-column product FlatList
        /category/6               → valid category, 0 products → "No products yet"
        /category/999             → invalid ID → "Category not found"
```

Home → tap a category card → `router.push({ pathname: '/category/[id]', params: { id } })` → the category screen. The Back button (or swipe back) returns to Home.

## Folder tree

```text
src/
  app/
    _layout.tsx          Root Stack
    (tabs)/
      _layout.tsx        Tab navigator (Home, Explore)
      index.tsx          Home: header, controlled search, category grid, pick-up points
      explore.tsx        Explore: hero banner, ready-made kits, campus tips
    category/
      [id].tsx           Dynamic category screen (FlatList, empty + not-found states)
  components/
    CategoryCard.tsx     Reusable category tile (category + onPress)
    ProductCard.tsx      Reusable product card (product + onAdd)
    PickupPointCard.tsx  Pick-up point card (photo, location, hours)
    app-tabs.tsx         Native tabs (iOS/Android)
    app-tabs.web.tsx     Tabs for web
  data/
    categories.ts        Category type + 6 categories
    products.ts          Product type + 15 products
    pickupPoints.ts      PickupPoint type + 3 pick-up points
    explore.ts           Kit and Tip types + Explore content
    unsplash.ts          Helper that builds Unsplash photo URLs
  constants/theme.ts     Starter theme values (tab inset etc.)
docs/screenshots/        README screenshots
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;      // number in data, "₹" added in the UI
  quantity: string;   // pack size, e.g. "Pack of 5"
  image: string;
};
```

| Category ID | Category | Products |
| --- | --- | --- |
| 1 | Stationery | Notebook, gel pens, sticky notes |
| 2 | Snacks | Masala noodles, dark chocolate, popcorn |
| 3 | Study Gear | Earphones, laptop sleeve, geometry box |
| 4 | Bottles & Mugs | Steel sipper, coffee mug, tea flask |
| 5 | Room Essentials | Desk lamp, extension board, alarm clock |
| 6 | Lab Supplies | *(none yet: used to show the empty state)* |

## What each assignment added

### A1: Home shell
- Header with app name, tagline ("Ready for your next class") and campus location, laid out in `flexDirection: 'row'` rows.
- Search `TextInput` with a descriptive placeholder.
- `ScrollView` with a "Shop by Category" title and intro text.
- All styles in `StyleSheet.create`; `SafeAreaView` from `react-native-safe-area-context`; every string inside `<Text>`.

### A2: Interactive Home + data-driven categories
- `const [searchQuery, setSearchQuery] = useState('')`, and the `TextInput` uses `value` + `onChangeText`, so it is a **controlled** input.
- The ✕ clear button appears only when `searchQuery.length > 0`.
- "Searching for: …" appears only when `searchQuery.trim()` is non-empty. Nothing is filtered.
- `CategoryCard` takes `category: Category` and `onPress: (category: Category) => void`.
- The grid comes from `categories.map(...)` with `key={category.id}`, laid out in 2 columns with `flexWrap: 'wrap'`.
- Polish: if a remote image fails to load, the card shows a fallback instead (the first letter for categories, "No image" for products).

### A3: Category navigation
- The root `Stack` holds the `(tabs)` group and `category/[id]`.
- A single dynamic route reads `useLocalSearchParams<{ id: string }>()` and calls `categories.find(item => item.id === id)`.
- The header title is `category?.name ?? 'Category'`.

### A4: Products and reusable cards
- `products.filter(product => product.categoryId === id)` keeps only that category's products.
- `ProductCard` shows the image, the name (`numberOfLines={2}`), the pack size, `₹price` and an ADD button.
- ADD calls `onAdd(product)`, and the screen shows `Alert.alert('Cart coming soon', '<product name> …')`. There is no cart state.

### A5: FlatList catalog
- `FlatList` with `data={categoryProducts}`, `renderItem={({ item }) => …}`, `keyExtractor={(item) => item.id}`, `numColumns={2}` and `columnWrapperStyle`.
- `ListHeaderComponent` shows the category title and item count.
- `ListEmptyComponent` shows "No products yet" for a **valid** category with zero products (Lab Supplies, ID 6).
- An **invalid** ID shows a separate, red-tinted "Category not found" screen with a "Back to Home" button.

### Polish (after A5)
- The category cards use real photos instead of icons.
- Home now has a **Pick-up points** section: three photo cards (Main Store, Library Kiosk, Hostel Block C Counter), each with its location and opening hours.
- Explore has a hero banner, a horizontal **Ready-made kits** carousel and a list of campus tips. Each kit opens its category through the same `/category/[id]` route.

## Test scenarios

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the app | Home shows the header, search box, "Shop by Category" and 6 category cards |
| 2 | Type `  pens ` in the search box | ✕ appears; "Searching for: pens" appears; the grid does not change |
| 3 | Type only spaces | ✕ appears, but there is no "Searching for" preview |
| 4 | Tap ✕ | The input clears and the preview disappears |
| 5 | Tap **Stationery** | The Stationery screen shows "3 items available" and 3 cards in 2 columns |
| 6 | Open each of categories 1–5 | The header title matches the card; only that category's products are shown |
| 7 | Tap ADD on "Steel Sipper Bottle" | Alert: "Steel Sipper Bottle can't be added yet — the cart is coming soon!" |
| 8 | Tap **Lab Supplies** | "0 items available" + "No products yet" empty card |
| 9 | Open `/category/999` (see below) | "Category not found" screen; Back to Home works |
| 10 | Press Back / swipe back from a category | You return to Home with the search text still there |
| 11 | Switch to the Explore tab and back | Tabs work; the category screen has no tab bar (it is in the root Stack) |
| 12 | On Explore, swipe the kits and tap **Late-Night Study Kit** | The Snacks category opens |
| 13 | Rotate the phone or use a small phone | Text stays readable; Home scrolls |

**Opening an invalid ID:** on web, go to `http://localhost:8081/category/999`. On a phone, run `npx uri-scheme open exp://<your-LAN-IP>:8081/--/category/999 --android` (or `--ios`). For a quick temporary check, you can also change `params: { id: category.id }` to `params: { id: '999' }` in `src/app/(tabs)/index.tsx`, test it, and change it back.

## Screenshots

| Home | Category (FlatList) | Empty category |
| --- | --- | --- |
| <img src="docs/screenshots/home.png" width="230" /> | <img src="docs/screenshots/category.png" width="230" /> | <img src="docs/screenshots/empty.png" width="230" /> |

| Invalid category | Pick-up points | Explore tab |
| --- | --- | --- |
| <img src="docs/screenshots/not-found.png" width="230" /> | <img src="docs/screenshots/pickup.png" width="230" /> | <img src="docs/screenshots/explore.png" width="230" /> |

*Screenshots are from the web build at a phone-sized viewport (390×844).*

## Credits

- Category, pick-up point and Explore photos come from [Unsplash](https://unsplash.com) and are free to use under the [Unsplash License](https://unsplash.com/license).
- Product images are from [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji) (MIT licence), loaded from the jsDelivr CDN.
