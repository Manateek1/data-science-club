import { createHash } from 'node:crypto';

export const mint = '6RhKrFhi6GQqxZoBQApqishRt1vv6jU7GkiHa9PmnrUB';
export const market = 'HorXBHd6cjLrKDRGzg5UzHH6oFLXDKLYJBxHrimwwpd9';

// SHA-256 of the simulated Token-2022 mint, excluding circulating supply
// (holders can burn DATA). Covers decimals, revoked authorities and metadata.
const expectedMint = 'b69e9f5c187b8fe0725bcec34ac329c5874b4fa0868b220e004885d548701b93';
// Manifest header bytes 16..79 hold the DATA and wrapped SOL public keys.
const pair = 'UJ34O21g3uN2mXWZjMmOradLfv5W3/WIVtCdwKrRyBQGm4hX/quBhPtof2NGGMA12sQ53BrrO1WYoPAAAAAAAQ==';

export function statusFor(accounts) {
  if (!Array.isArray(accounts) || accounts.length !== 2) throw Error('RPC response missing');
  const [token, book] = accounts;
  if (token === null && book === null) return { status: 'pending' };
  if (token?.owner !== 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb' ||
      book?.owner !== 'MNFSTqtC93rEfYHB6hF82sKdZpUDFWkViLByLd1k1Ms' ||
      token.executable || book.executable || token.data?.[1] !== 'base64' || book.data?.[1] !== 'base64') {
    throw Error('Unexpected account');
  }
  const bytes = Buffer.from(token.data[0], 'base64');
  const header = Buffer.from(book.data[0], 'base64');
  if (bytes.length !== 382 || bytes.readBigUInt64LE(36) > 1000000000000n ||
      createHash('sha256').update(bytes.fill(0,36,44)).digest('hex') !== expectedMint ||
      header.length < 256 || header.readBigUInt64LE() !== 4859840929024028656n ||
      header.subarray(16,80).toString('base64') !== pair) throw Error('Unexpected mint or market');
  return { status: 'live', mint, market };
}
