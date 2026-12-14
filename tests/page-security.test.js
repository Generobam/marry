import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { participation } from '../participation-config.js';

for (const file of ['index.html', 'admin.html']) {
  test(`${file} restricts scripts and native form submissions before loading modules`, async () => {
    const html = await readFile(new URL('../' + file, import.meta.url), 'utf8');
    const head = html.split('<script')[0];
    const policy = head.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/i)?.[1];
    assert.ok(policy);
    const directives = policy.split(';').map(value => value.trim());
    for (const rule of ["script-src 'self'", "form-action 'none'", "base-uri 'none'"]) {
      assert.ok(directives.includes(rule), rule);
    }
    for (const url of [participation.apiUrl, participation.supabaseUrl].filter(Boolean)) {
      const allowed = directives.find(rule => rule.startsWith('connect-src ')).split(/\s+/);
      assert.ok(allowed.includes(new URL(url).origin));
    }
    if (file === 'admin.html') {
      const login = html.match(/<form [^>]*id="admin-login"[^>]*>[\s\S]*?<\/form>/)?.[0];
      assert.match(login, /^<form [^>]*method="post"/i);
      assert.match(login, /<button [^>]*\bdisabled\b[^>]*>/);
    }
  });
}
