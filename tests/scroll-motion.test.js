import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { enterProgress, crossProgress, pinProgress } from '../scroll-motion.js';

test('entering scenes run from 0 to 1 and stay there', () => {
  const at = scroll => enterProgress(scroll, 1000, 2000, .9, .4);
  assert.equal(at(0), 0);
  assert.equal(at(1100), 0);
  assert.equal(at(1350), .5);
  assert.equal(at(1600), 1);
  assert.equal(at(9000), 1);
});

test('drifting photos are neutral at the centre of the screen', () => {
  assert.equal(crossProgress(1000, 1000, 1400, 200), 0);
  assert.equal(crossProgress(0, 1000, 1400, 200), -1);
  assert.equal(crossProgress(5000, 1000, 1400, 200), 1);
});

test('the pinned scene is fully open before it is released', () => {
  assert.equal(pinProgress(0, 1000, 2000, 1900), 0);
  assert.equal(pinProgress(2900, 1000, 2000, 1900), 1);
  assert.ok(Number.isFinite(pinProgress(2000, 1000, 2000, 500)));
});

test('every module the invitation imports is deployed', async () => {
  const source = file => readFile(new URL('../' + file, import.meta.url), 'utf8');
  const build = await source('scripts/build.mjs');
  for (const [, file] of (await source('app.js')).matchAll(/from '\.\/([^']+)'/g)) assert.ok(build.includes(`'${file}'`), file);
});
