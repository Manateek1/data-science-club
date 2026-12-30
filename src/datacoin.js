const label = document.querySelector('#coin-status');
const details = document.querySelector('#coin-info');
const address = document.querySelector('#coin-address');
const book = document.querySelector('#coin-market');

async function refresh() {
  try {
    const response = await fetch('/api/datacoin');
    if (!response.ok) throw Error();
    const state = await response.json();
    if (state.status === 'pending') {
      label.textContent = 'Coming soon';
    } else {
      const valid = key => /^[1-9A-HJ-NP-Za-km-z]{43,44}$/.test(key);
      if (state.status !== 'live' || !valid(state.mint) || !valid(state.market)) throw Error();
      label.textContent = 'Live on Solana';
      address.textContent = state.mint;
      address.href = 'https://explorer.solana.com/address/' + state.mint;
      book.href = 'https://app.manifest.trade/market/' + state.market;
      details.hidden = false;
      return;
    }
  } catch {
    label.textContent = 'Status unavailable';
  }
  setTimeout(refresh, 60000);
}
refresh();
