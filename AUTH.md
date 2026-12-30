# REVIVE accounts

The homepage Log in button opens sign-in, registration and password reset.
Signing up also signs you in. New users see optional setup. Signed-in users can edit or delete their private profile.
Guest plans stay separate. Browser storage is not private from other users of the same browser profile.

## Local testing

Use the Node and pnpm versions in .mise.toml. Run `pnpm install --frozen-lockfile`.
Set `NEXT_PUBLIC_USE_AUTH_EMULATOR=true` in .env.local.
Run `pnpm dlx firebase-tools emulators:start --only auth,firestore --project demo-revive`
and `pnpm dev` in separate terminals. Use invented credentials only.
Run `node tests/profiles.mjs` to check owner access and validation locally.
Test accounts disappear when the emulator stops. Reset links print in its terminal.

## Production

The public Firebase Web app configuration in `src/lib/auth.ts` targets `revive-10d99`.
Production builds ignore the emulator flag. With the flag unset development uses real accounts too.
Email/password sign-in is enabled with an eight-character minimum. Add new production domains in Firebase Authentication settings before changing hosts.
Never put service account credentials in the client.

## Recovery profiles

The Standard default database in Singapore stores one document per user at `profiles/{uid}`.
The owner can get, create, replace or delete that document. There are no list queries.
Each field is an enumerated choice or empty. Injuries are limited to six distinct choices.
Sleep, health and injury answers are session-only unless the user checks the adult sync option.
This is a self-declaration in the UI, not age verification or parental consent.
Session preview writes nothing. Skipping the questionnaire also writes nothing.
Deleting the profile keeps the Firebase Auth identity and the separate guest plan.
Deploy changes to firestore.rules independently of the frontend.
