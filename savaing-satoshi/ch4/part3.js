const crypto = require('crypto')

compressedPublicKey = '03e2e020d9382022474d166509c5d4c62cb3c46cb38e7481187bd73adc0f17d93c'

// Get the sha256 digest of the compressed public key.
// Then get the ripemd160 digest of that sha256 hash
// Return 20-byte array

//compressed public key is string, so we have to deal it as binary(hex) 
//make buffer and read 2string as on byte
//hasing through sha256, RIPE160
//return as hex string
function hashCompressed(compressedPublicKey) {
    
   //hex -> buffer 
   const pubKeyBuffer = Buffer.from(compressedPublicKey, 'hex')

   //1. SHA256
   const sha256Hash = crypto.createHash('sha256').update(pubKeyBuffer).digest()

   //2.RIPEDM160
   const ripemd160Hash = crypto.createHash('ripemd160').update(sha256Hash).digest()

   return ripemd160Hash.toString('hex')
}


const hashed = hashCompressed(compressedPublicKey)

console.log(hashed)

console.log(hashed.length);
