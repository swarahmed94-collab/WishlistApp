# Wishlist App — Route E-commerce Assignment

React Native • Expo • TypeScript • Redux Toolkit • Axios

## Demo
[Watch the application demo](https://drive.google.com/file/d/1AKXddNuipZBsRl1KVW51yox0lhhLCJN8/view?usp=sharing)

The existing demo link was preserved; replace it with a recording of this build if needed.

## Run

```bash
npm ci
npx expo start --clear
```

Use Expo Go compatible with the project's installed SDK. Register or sign in to a Route test account from Profile. No credentials are committed.

## Assignment implementation

| Requirement | Source |
|---|---|
| Wishlist UI | [WishlistScreen.tsx](src/presentation/screens/WishlistScreen.tsx) |
| Add/get/remove favorites | [WishlistUseCases.ts](src/domain/usecases/WishlistUseCases.ts) |
| Wishlist repository contract | [ShopRepositories.ts](src/domain/repositories/ShopRepositories.ts) |
| Repository implementation | [WishlistRepository.ts](src/data/repositories/WishlistRepository.ts) |
| API endpoints | [RouteRemoteDataSource.ts](src/data/datasources/RouteRemoteDataSource.ts) |
| Loading, errors, empty states | [ScreenStates.tsx](src/presentation/components/ScreenStates.tsx) |
| Error normalization | [api.ts](src/core/api.ts) |
| Redux state | [store.ts](src/presentation/state/store.ts) |
| Navigation | [ShopNavigator.tsx](src/presentation/navigation/ShopNavigator.tsx) |
| Automated tests | [wishlist.test.cjs](tests/wishlist.test.cjs) |

## Architecture

```text
App → Navigation → Screens + reusable components
                       ↓
                 Controller hook → Redux state
                       ↓
              Domain use cases
                       ↓
              Repository interfaces
                       ↑ implemented by
              Data repositories → Route remote data source → REST API
```

The domain defines entities, repository contracts and business use cases without React Native or Axios. The data layer implements those contracts, maps API fields and handles requests. The composition root (core/dependencies.ts) injects implementations into use cases. The presentation controller invokes use cases, updates Redux with server responses, and manages loading/error states. SecureStore persists the session; wishlist and cart belong to the account on the server.

## API

Base URL: https://ecommerce.routemisr.com/api/v1

[Instructor's Postman documentation](https://documenter.getpostman.com/view/5709532/2s93JqTRWN)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /products | Product list |
| POST | /auth/signup | Register |
| POST | /auth/signin | Sign in |
| GET | /wishlist | User favorites |
| POST | /wishlist | Add product |
| DELETE | /wishlist/:productId | Remove product |
| GET | /cart | Cart |
| POST | /cart | Add product |
| PUT | /cart/:productId | Change quantity |
| DELETE | /cart/:productId | Remove product |

Protected requests use the token header, and prices are displayed in EGP. Profile displays account identity and sign-out. Payment and order checkout are not in assignment scope.

## Verification

```bash
npm run typecheck
npm test
```

Tests use mocked HTTP responses, not a real user's account. On a device: sign in, load products, save a favorite, open Wishlist, remove it, verify empty state, add to cart, verify quantities, restart and verify session/server favorites, and test loss of network plus refresh. Record a demo of the actual build. Do not commit passwords, tokens, node_modules, Expo caches or environment files.
