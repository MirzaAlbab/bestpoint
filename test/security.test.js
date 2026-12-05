const { test } = require('node:test');
const assert = require('node:assert/strict');
const { createSessionOptions } = require('../config/session');
test('session requires a strong runtime secret', () => {
  assert.throws(() => createSessionOptions({}), /SESSION_SECRET/);
  assert.throws(() => createSessionOptions({ SESSION_SECRET: 'short' }), /SESSION_SECRET/);
  const opts = createSessionOptions({ SESSION_SECRET: 'x'.repeat(32) }, () => ({}));
  assert.equal(opts.secret, 'x'.repeat(32));
});
test('session cookie uses proxy-aware secure setting and a rolling duration', () => {
  const opts = createSessionOptions({ SESSION_SECRET: 'x'.repeat(32), NODE_ENV: 'production' }, () => ({}));
  assert.equal(opts.cookie.secure, true);
  assert.equal(opts.cookie.maxAge, 3600000);
  assert.equal(opts.cookie.expires, undefined);
});
