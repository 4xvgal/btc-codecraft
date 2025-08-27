const bech32 = require('@savingsatoshi/bech32js')

const compressedPublicKeyHash = Buffer.from('76ecf5c53363c6b8812536135d5c162af00bad6c', 'hex')

// Insert checksum and metadata, encode using bech32 and return a string
// See the library source code for the exact API.
// https://github.com/saving-satoshi/bech32js/blob/main/bech32.js

function hashToAddress(hash) {
    
}