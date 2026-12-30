# REVIVE accounts

The homepage Log in button opens sign-in, registration and password reset.
Signing up also signs you in. Plans remain browser-local, indexed by Firebase UID.
Guest plans stay separate. Browser storage is not private from other users of the same browser profile.

## Local testing

Use the Node and pnpm versions in .mise.toml. Run `pnpm install --frozen-lockfile`.
Set `NEXT_PUBLIC_USE_AUTH_EMULATOR=true` in .env.local.
Run `pnpm dlx firebase-tools emulators:start --only auth --project demo-revive`
and `pnpm dev` in separate terminals. Use invented credentials only.
Test accounts disappear when the emulator stops. Reset links print in its terminal.

## Production

The public Firebase Web app configuration in `src/lib/auth.ts` targets `revive-10d99`.
Production builds ignore the emulator flag. With the flag unset development uses real accounts too.
Email/password sign-in is enabled with an eight-character minimum. Add new production domains in Firebase Authentication settings before changing hosts.
Never put service account credentials in the client.
