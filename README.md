# CampusStore 🎒

CampusStore is a mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. It is built with **Expo + React Native + TypeScript + Expo Router**.

> It is a browsing interface only: there is no checkout, cart or login.

## Milestone status

| Tag            | Milestone                    | Status |
| -------------- | ---------------------------- | ------ |
| `assignment-1` | Static CampusStore Home shell | ✅     |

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

## Screenshots

| A1 Home |
| --- |
| <img src="docs/screenshots/a1-home.png" width="250" /> |
