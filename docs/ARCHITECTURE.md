# Architecture

SmartLearn follows a feature-friendly Expo architecture:

```text
app/                      Expo Router routes
src/components/           reusable UI and feature components
src/data/                 local seed data matching Figma screens
src/hooks/                UI and state hooks
src/providers/            app-level providers
src/services/api/         API client + error types
src/services/repositories data access boundary
src/store/                persisted Zustand stores
src/theme/                design tokens extracted from Figma styling
```

## Data flow

Screen → TanStack Query → Repository → API client or local seed data.

Zustand owns only local UI state and persisted preferences:

- onboarding completion
- selected category
- lesson step completion
- theme/reduced-motion preferences

## Design system

All screens use shared tokens for color, spacing, radius, shadows, and typography. This keeps spacing and sizing consistent with the mobile frames visible in the Figma export.
