# Comida Rápida App

A fast-food ordering mobile app built with [Expo](https://expo.dev) + React Native
(TypeScript) and React Navigation.

## Features

- Onboarding screen
- Home with search, categories and featured items
- Menu browsing by category
- Product detail with quantity selector
- Cart with live totals (subtotal, delivery, service fee, tax)
- Checkout with address & payment method selection
- Order success + live order tracking timeline
- Profile screen

## Getting started

```bash
npm install
npm start
```

Then press `i` for iOS simulator, `a` for Android emulator, or scan the QR
code with Expo Go.

## Project structure

```
App.tsx                  # App entry, providers
src/
  components/             # Reusable UI building blocks
  context/CartContext.tsx # Cart state (add/remove/update quantity, totals)
  data/menu.ts             # Sample menu, categories, addresses, payment methods
  navigation/               # Root stack + bottom tab navigators
  screens/                   # One file per screen
  theme/                       # Colors, typography, spacing tokens
  utils/support.ts              # Formatting & totals helper functions
```

## Note on design source

This implementation was built from a product spec (fast-food ordering flow)
rather than a pixel-accurate import, because the linked Claude Design project
(`Comida Rapida App.dc.html`) could not be fetched in this environment —
`/design-login` requires an interactive terminal, and outbound access to
`claude.ai/design` returned 403. Swap the emoji-based placeholder art in
`src/data/menu.ts` for real product photography and adjust `src/theme/colors.ts`
to match your brand once the source design is available.
