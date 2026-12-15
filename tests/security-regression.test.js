const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');
const manifest = readFileSync(new URL('../android/app/src/main/AndroidManifest.xml', import.meta.url), 'utf8');
const filePaths = readFileSync(new URL('../android/app/src/main/res/xml/file_paths.xml', import.meta.url), 'utf8');

test('native API requests use HTTPS', () => {
  assert.match(html, /https:\/\/explorer\.onuros\.com/);
  assert.doesNotMatch(html, /http:\/\/127\.0\.0\.1:8545/);
});

test('new wallet vaults use the stronger versioned KDF', () => {
  assert.match(html, /VAULT_KDF_ITERATIONS = 600000/);
  assert.match(html, /kdf: 'PBKDF2-SHA256'/);
  assert.match(html, /vaultObj\.iterations === undefined \? 100000/);
});

test('legacy biometric bypass is not available', () => {
  assert.doesNotMatch(html, /BIO_SECURE_ENCLAVE_/);
  assert.match(html, /async function checkBiometricSupport\(\) \{\s+return false;/);
  assert.match(html, /Biometric unlock is disabled/);
});

test('untrusted HTML template values are escaped', () => {
  assert.match(html, /function escapeHtml\(value\)/);
  assert.match(html, /escapeHtml\(data\.status\)/);
  assert.match(html, /escapeHtml\(b\.previous_hash\)/);
  assert.match(html, /escapeHtml\(txRes\.tx_hash\)/);
});

test('Android wallet disables backup and cleartext traffic', () => {
  assert.match(manifest, /android:allowBackup="false"/);
  assert.match(manifest, /android:usesCleartextTraffic="false"/);
});

test('Android FileProvider is restricted to app cache', () => {
  assert.match(filePaths, /<cache-path/);
  assert.doesNotMatch(filePaths, /<external-path/);
});
