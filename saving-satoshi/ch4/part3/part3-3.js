const bech32 = require('@savingsatoshi/bech32js');

const compressedPublicKeyHash = Buffer.from('76ecf5c53363c6b8812536135d5c162af00bad6c', 'hex'); // 20 bytes

function hashToAddress(hash) {
  // program은 바이트 배열이면 됨 (Buffer도 OK)
  return bech32.encode('tb', 0, Uint8Array.from(hash)); // testnet, witness v0 P2WPKH
}

console.log(hashToAddress(compressedPublicKeyHash));