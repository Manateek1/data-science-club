import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// Wallets may keep using these exact URLs. Publish any future changes under a new version.
const root = new URL('../public/assets/datacoin/v1/', import.meta.url);
const expected = {
  'logo.png': '06f1e7e59fac5010b02917b0fd8ac1b18c6c3f7e40a9f2493c6c81d42bcb1483',
  'metadata.json': '2277ec5a9d388f6f1cf286e1da2edcffaaa8c3d698f8d81da06c3860983d04fa',
};

for (const [file, hash] of Object.entries(expected)) {
  test(`DataCoin v1 ${file} matches the published copy`, () => {
    const bytes = readFileSync(new URL(file, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), hash);
  });
}
