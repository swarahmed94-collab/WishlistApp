# Submission checklist

## Before recording
- [ ] Run npm ci (only needed for a fresh project).
- [ ] Run npm run typecheck and npm test; resolve failures before recording.
- [ ] Run npx expo start --clear and open Expo Go.
- [ ] Sign in using your own course API test account. Do not show passwords in the video.
- [ ] Add a product to wishlist; open Wishlist; remove it; demonstrate empty screen.
- [ ] Add a product to cart, update quantity, and remove it.
- [ ] Restart the app and verify the server-backed wishlist and session.
- [ ] Disconnect/reconnect internet and test refresh/error handling.
- [ ] Record the current version, upload the video with working access, update README demo link.

## GitHub
- [ ] git status --short: check there are no credentials, caches or node_modules.
- [ ] git add -A; git diff --cached --stat; git commit; git pull --rebase origin main; git push origin main.
- [ ] Stop if Git reports a conflict. Never force-push.
- [ ] Open the repository root and src folders in an incognito browser.
- [ ] Check the README links to each source file and demo.
- [ ] Remove an obsolete file named video only if confirmed it is the earlier invalid file.
- [ ] Submit the repository root URL (not an individual file) and the current demo link.
- [ ] Ask the mentor to identify any additional required code if the comment remains unclear.

## Automated validation performed
- TypeScript checked against the existing repository's Expo SDK 58 dependency lock.
- Expo iOS JavaScript bundle export completed successfully; this is not a physical-device test.
- Six automated tests: wishlist add/get/remove, rejected mutation, cart quantity,
  session persistence/validation, mocked Route API request contracts, error normalization.
- Device runtime, actual account login and live authenticated mutations still require the student test above.
