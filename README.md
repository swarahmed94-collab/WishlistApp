# Wishlist App
React Native / Expo / TypeScript / Redux Toolkit / Axios.

## Run
`npm install`, then `npx expo start`.

## Features
Home, search, category filters, product details, wishlist, cart quantities and local profile. Wishlist, cart and profile are persisted with AsyncStorage. Product data comes from DummyJSON REST API; wishlist/cart/profile are local demo features, not authenticated server endpoints. Prices are USD.

## Structure
`src/core` HTTP client and errors; `src/domain` product contracts; `src/data` repository and storage; `src/presentation` Redux state and UI.

## Verify
Run `npm run typecheck`. On a device, add a favorite, open Wishlist, remove it, add a cart item, change quantity, restart and verify persistence. Test search, profile and offline retry. No payment or real account backend.
## 🎥 Application Demo

[Watch the React Native Wishlist Demo](https://drive.google.com/file/d/1AKXddNuipZBsRl1KVW51yox0lhhLCJN8/view?usp=sharing)
