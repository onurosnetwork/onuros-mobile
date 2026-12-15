// Browser mining is disabled until a production block-template protocol,
// consensus verifier, and audited WASM miner are available.
self.postMessage({
  type: 'ERROR',
  message: 'Browser mining is disabled in this experimental wallet. No production block-template or proof-verification pipeline is available.'
});
