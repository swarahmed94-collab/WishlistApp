# Wishlist App
React Native / Expo / TypeScript / Redux Toolkit / Axios.

## Run
`npm install`, then `npx expo start`.

## Features
Home, search, category filters, product details, server-backed wishlist and cart, registration and login.

## Structure
`src/core` HTTP client and errors; `src/domain` product contracts; `src/data` repository and storage; `src/presentation` Redux state and UI.

## Verify
Run `npm run typecheck`. On a device, add a favorite, open Wishlist, remove it, add a cart item, change quantity, restart and verify persistence. Test search, profile and offline retry. No payment or real account backend.
## 🎥 Application Demo

[Watch the React Native Wishlist Demo](https://drive.google.com/file/d/1120uBLrIT5BPCGTd23nCdi_A3CCd_CJP/view?usp=sharing)


<!-- ROUTE_API_START -->
## Route API integration

Base URL: https://ecommerce.routemisr.com/api/v1

[Course API documentation](https://drive.google.com/file/d/1120uBLrIT5BPCGTd23nCdi_A3CCd_CJP/view?usp=sharing)

Create an account or sign in to use the wishlist and cart. Both are stored on the API server; the session is saved using Expo SecureStore. Prices are displayed in EGP. No payments are implemented.

Run `npx expo start --clear`. Check `npm run typecheck` before submitting. Replace the previous demo link with the new recording.
<!-- ROUTE_API_END -->
