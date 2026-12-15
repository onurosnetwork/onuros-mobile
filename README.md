# Onuros Mobile Wallet (Capacitor)

This repository contains a Capacitor iOS/Android wrapper around the Onuros wallet web application in www/ and its bundled WebAssembly module.

> **SECURITY STATUS: EXPERIMENTAL — NOT APPROVED FOR REAL FUNDS OR STORE RELEASE.**
>
> The wallet currently stores an encrypted seed vault in browser Web Storage. It does not yet use a native iOS Keychain or Android hardware-backed Keystore for the wallet secret. Biometric unlock is disabled because the previous implementation derived its encryption key from a public credential ID and was not authenticator-bound. The wallet's transaction-proof and server-side note-scanning dependencies are not production-ready.

## Current security behavior

- New vaults use AES-256-GCM with PBKDF2-HMAC-SHA256 at 600,000 iterations and a random 16-byte salt and 12-byte IV.
- Legacy vaults without KDF metadata remain decryptable using their original 100,000 iterations and are upgraded after successful password unlock.
- New wallet creation and import require a 12-character minimum password. This is only a minimum, not a guarantee of password strength.
- The encrypted vault is stored in localStorage. JavaScript running in the wallet origin can access it; this is not equivalent to native secure storage.
- Biometric unlock is disabled until an authenticator-bound secret derivation or native secure-storage integration is implemented and reviewed.
- Android app backup and cleartext network traffic are disabled. FileProvider access is restricted to the app cache.
- Native builds use the HTTPS endpoint https://explorer.onuros.com. Deployment TLS and server authenticity still need operational verification.
- Untrusted API and cached block values interpolated into HTML templates are escaped.
- Selected 32-byte seed input buffers and allocated JSON output buffers in WASM memory are cleared before release. JavaScript strings and garbage-collected objects cannot be reliably zeroized.

## Build

```bash
npm install
npm test
npx cap sync android
npx cap sync ios
```

Android and iOS workflows run the source-level security regression tests. Android artifacts produced by CI are unsigned. The iOS IPA is also unsigned and is a development artifact, not an App Store-ready distribution package. Store distribution requires signing, provisioning, release review, and device testing.

## Required before production

1. Replace localStorage-only wallet secret storage with reviewed native Keychain/Keystore-backed storage, with a secure cross-platform recovery design.
2. Implement a real authenticator-bound biometric unlock flow; never derive a vault key from a public credential ID.
3. Verify that the bundled WASM binary matches reproducible reviewed source and has no placeholder cryptographic functions.
4. Integrate a complete production transaction proof and independently verified node protocol.
5. Replace server-side address-based note scanning with a privacy-preserving client-side scanning protocol.
6. Add a strict Content Security Policy, dependency review, XSS testing, and signed artifact provenance.
7. Test on supported iOS and Android devices, including backup/restore, app migration, lock/unlock, memory behavior, and interrupted upgrades.
8. Obtain independent mobile and cryptographic security reviews before handling real funds.

## License

Licensed under either Apache-2.0 or MIT, at your option.
