# SmartLearn Expo App

A production-ready React Native + Expo application from the provided `Assignment - React Native.fig` file. The app recreates the pastel education UI shown in the Figma.

## Screen recording

https://github.com/user-attachments/assets/ccea7972-299b-4a3e-a822-b2413d8de8b8

## Stack

- Expo SDK 54
- React 19.1.0 + React Native 0.81.5
- Expo Router file-based navigation with typed routes enabled
- TypeScript strict mode
- Zustand persisted state
- TanStack Query data orchestration
- Reanimated micro-interactions
- Jest + React Native Testing Library
- EAS Build / Submit config

## Quick start

Install the libraries

```bash
npm install
```

Prebuild native folders

```bash
Generate native Android and iOS folders: npx expo prebuild
Clean regenerate: npx expo prebuild --clean

=> Expo CLI uses prebuild to generate native Android and iOS directories.
```

Local native run

```bash
For Android: npx expo run:android
For iOS: npx expo run:ios

=> These commands compile native Android/iOS apps locally.
Use this when you need native folders or local native debugging.
```

Run quality checks:

```bash
npm run typecheck
npm run lint
npm run test
```

The main screens map to the frames visible in the Figma thumbnail:

1. `app/onboarding.tsx` — Personalized Learning welcome screen
2. `app/(tabs)/home.tsx` — Home dashboard with AI buddy, categories, and lessons
3. `app/(tabs)/analytics.tsx` — Analytics screen with streak chart and skill progress
4. `app/(tabs)/learn.tsx` — Lesson library / fun sounds learning list
5. `app/lesson/[id].tsx` — Interactive lesson detail flow

## Production notes

- The app is data-layer ready: replace `src/services/repositories/*` with real API calls while keeping screen contracts unchanged.
- EAS profiles are configured in `eas.json`.
- New Architecture is enabled in `app.config.ts`.
- Expo Router typed routes are enabled through `experiments.typedRoutes`.
