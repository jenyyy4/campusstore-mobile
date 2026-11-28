# CampusStore 🎒

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is built with **Expo + React Native + TypeScript + Expo Router**.

> It is a browsing interface only: there is no checkout, cart or login.

## Milestone status

| Tag            | Milestone                    | Status |
| -------------- | ---------------------------- | ------ |
| `assignment-1` | Static CampusStore Home shell | ✅     |
| `assignment-2` | Controlled search + reusable category grid | ✅ |
| `assignment-3` | Stack + Tabs + dynamic category detail screen | ✅ |
| `assignment-4` | Typed products + category filtering + reusable ProductCard | ✅ |

## Run the app

```bash
npm install
npx expo start
```

- **Phone:** install **Expo Go** (Play Store / App Store), keep the phone on the same Wi‑Fi as your laptop, and scan the QR code shown in the terminal. On iPhone, scan it with the Camera app.
- **Android emulator:** press `a` in the terminal.
- **iOS simulator (macOS):** press `i` in the terminal.
- **Web:** press `w` in the terminal.

## Assignment 1: Home shell

| Requirement | Where it is |
| --- | --- |
| App name, tagline and campus location in the header | `src/app/index.tsx` → `header` |
| Horizontal rows with `flexDirection: 'row'` | `topRow` (brand + badge), `locationRow`, `searchBox`, `infoRow` |
| Search `TextInput` with an informative placeholder (uncontrolled) | `searchSection` |
| `ScrollView` with a "Shop by Category" title and intro text | `scroll` |
| All styles in `StyleSheet.create` | bottom of `src/app/index.tsx` |
| Safe area via `SafeAreaView` from `react-native-safe-area-context`; every string is inside `<Text>` | whole screen |

## Assignment 2: interactive Home + data-driven categories

| Requirement | Where it is |
| --- | --- |
| `searchQuery` state with `useState`; `TextInput` uses `value` + `onChangeText` | `src/app/index.tsx` |
| Clear (✕) button only while the input is non-empty | `searchQuery.length > 0 && <Pressable …>` |
| "Searching for: …" preview when `searchQuery.trim()` is non-empty; no filtering | `trimmedQuery.length > 0 && <Text …>` |
| `Category` type `{ id, name, image }` + 6 campus categories | `src/data/categories.ts` |
| Reusable `CategoryCard` with `category: Category` and an `onPress` callback | `src/components/CategoryCard.tsx` |
| 2-column grid from `categories.map(...)` with `key={category.id}` and `flexWrap` | `src/app/index.tsx` → `grid` |
| Tapping a card shows an `Alert` with that category's name | `handleCategoryPress` |
| Polish: if an image fails to load, the card shows the category's first letter instead | `CategoryCard` → `imageFailed` |

## Assignment 3: category navigation

| Requirement | Where it is |
| --- | --- |
| Root `Stack` (tabs group + category screen) | `src/app/_layout.tsx` |
| Native tab navigator for Home and Explore | `src/app/(tabs)/_layout.tsx` → `src/components/app-tabs.tsx` |
| A single dynamic route for every category | `src/app/category/[id].tsx` |
| `useRouter()` + `router.push({ pathname: '/category/[id]', params: { id } })` | `src/app/(tabs)/index.tsx` → `handleCategoryPress` |
| Typed `useLocalSearchParams<{ id: string }>()` + `categories.find(...)` | `src/app/category/[id].tsx` |
| Header title `category?.name ?? 'Category'` | `<Stack.Screen options={{ title: … }} />` |
| An unknown ID such as `/category/999` shows "Category not found" without crashing | `[id].tsx` → not-found branch |

## Assignment 4: products and reusable cards

| Requirement | Where it is |
| --- | --- |
| `Product` type `{ id, categoryId, name, price, quantity, image }` | `src/data/products.ts` |
| 15 products, 3 in each of categories 1–5; every `categoryId` is a real category ID | `src/data/products.ts` |
| `ProductCard` with `product: Product` and `onAdd: (product: Product) => void` | `src/components/ProductCard.tsx` |
| Name (max 2 lines), image, pack size, `₹` price and an ADD button | `ProductCard` |
| `products.filter(p => p.categoryId === id)` rendered with ScrollView + `map` and `key={product.id}` | `src/app/category/[id].tsx` |
| ADD shows a product-specific "cart coming soon" `Alert`; no cart state | `handleAdd` |
| Unknown category still shows "Category not found" | `if (!category)` branch |

`price` is stored as a number (`85`); the screen adds the currency symbol (`₹{product.price}`).

## Screenshots

| A1 Home |
| --- |
| <img src="docs/screenshots/a1-home.png" width="250" /> |
