import { mint, market, statusFor } from '../lib/datacoin.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();
  try {
    const result = await fetch('https://api.mainnet-beta.solana.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(7000),
      body: JSON.stringify({
        jsonrpc: '2.0', id: 1, method: 'getMultipleAccounts',
        params: [[mint, market], { encoding: 'base64', commitment: 'finalized', dataSlice: {offset:0, length:382} }]
      })
    });
    if (!result.ok) throw Error('RPC unavailable');
    const body = await result.json();
    const state = statusFor(body.result?.value);
    res.setHeader('Cache-Control', 'public, max-age=10, s-maxage=30');
    return res.status(200).json(state);
  } catch {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({ status: 'unavailable' });
  }
}
