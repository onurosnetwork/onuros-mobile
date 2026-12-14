# Onuros Shielded Mobile Wallet (iOS & Android)

[![Build Android](https://github.com/onurosnetwork/onuros-mobile/actions/workflows/build-android.yml/badge.svg)](https://github.com/onurosnetwork/onuros-mobile/actions/workflows/build-android.yml)
[![Build iOS](https://github.com/onurosnetwork/onuros-mobile/actions/workflows/build-ios.yml/badge.svg)](https://github.com/onurosnetwork/onuros-mobile/actions/workflows/build-ios.yml)
[![License](https://img.shields.io/badge/license-MIT%2FApache--2.0-blue.svg)](LICENSE)
[![Post-Quantum](https://img.shields.io/badge/crypto-MAYO--3%20%2B%20Plonky3-purple.svg)]()

> **The Native Mobile Shielded Wallet for Onuros Network. Fully packaged for Apple App Store (iOS `.ipa`) and Google Play Store (Android `.apk` / `.aab`).**

---

## 📱 Mobile Architecture

* **Framework:** Capacitor Native Bridge wrapping isolated WebAssembly linear memory.
* **Biometric Hardware Integration:**
  * **iOS:** Apple Secure Enclave (`LocalAuthentication` / `WebAuthn` FaceID & TouchID).
  * **Android:** Android BiometricPrompt (`Keymaster` / `Titan` Hardware Keystore).
* **Cryptographic Engine:** Pure Rust compiled to WebAssembly (`wormhole_wasm.wasm`), computing NIST Level 3 MAYO-3 signatures and client STARK proof verification in `< 2.5 ms`.
* **Zero-Knowledge Privacy:** 100% shielded UTXO model with BIP 157/158 oblivious compact block filters.

---

## 🚀 Building & Publishing

### 1. Automated Cloud Builds (No Mac Required!)
This repository uses **GitHub Actions** to automatically compile native binaries:
* **Android:** Automatically compiles `Onuros-Wallet-debug.apk` and `Onuros-Wallet-GooglePlay.aab` on Ubuntu runners.
* **iOS:** Automatically compiles `Onuros-Wallet-iOS.ipa` and Xcode archive on Apple Silicon macOS runners.

Simply push a tag (e.g. `v0.1.0-mobile`) to generate official store-ready binaries under the **Releases** tab.

---

### 2. Google Play Store Submission (Android)

1. Open in Android Studio:
   ```bash
   npx cap open android
   ```
2. For production store release, create a signed release bundle:
   * In Android Studio: **Build &rarr; Generate Signed Bundle / APK &rarr; Android App Bundle (.aab)**.
   * Or use the cloud-generated `Onuros-Wallet-GooglePlay.aab` from GitHub Actions.
3. Upload `Onuros-Wallet-GooglePlay.aab` to [Google Play Console](https://play.google.com/console).

---

### 3. Apple App Store Submission (iOS)

1. Open in Xcode on macOS:
   ```bash
   npx cap open ios
   ```
2. Configure your Apple Developer Team in **Signing & Capabilities**.
3. Select **Product &rarr; Archive**.
4. In the Organizer window, click **Distribute App &rarr; App Store Connect &rarr; Upload** (for TestFlight or App Store review).

---

## 🔒 Security Guarantees

* **Encrypted Vault:** Keystore entropy is encrypted with AES-256-GCM using PBKDF2 (100,000 iterations) or hardware-bound biometric key.
* **Memory Scrubbing:** Ephemeral keys are scrubbed from RAM immediately after transaction signing.
* **Oblivious Scanning:** No transaction history, public addresses, or balances are ever queried in plaintext.

---

## 📄 License
Licensed under either of [Apache License, Version 2.0](LICENSE-APACHE) or [MIT License](LICENSE-MIT) at your option.
