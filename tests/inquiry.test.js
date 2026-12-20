import test from 'node:test';
import assert from 'node:assert/strict';
import { onRequestPost } from '../functions/api/inquiry.js';

test('inquiries validate input, verify the challenge and require accepted delivery', async t => {
  const origin = 'https://example.com';
  const env = { PUBLIC_INQUIRIES_ENABLED: 'true', TURNSTILE_SECRET_KEY: 'test', INQUIRY_WEBHOOK_URL: 'https://example.org/inbox' };
  const submit = (fields, config = env) => {
    const body = new URLSearchParams({name:'Test',company:'Example',email:'test@example.org',kind:'contact',
      'cf-turnstile-response':'test', ...fields});
    return onRequestPost({env:config, request:new Request(origin+'/api/inquiry', {method:'POST',
      headers:{origin,'content-length':String(body.toString().length)}, body})});
  };
  let action = 'contact';
  let delivered = false;
  const payloads = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (url === env.INQUIRY_WEBHOOK_URL) {
      payloads.push(JSON.parse(options.body));
      return new Response(null, {status:delivered ? 204 : 502});
    }
    assert.equal(url,'https://challenges.cloudflare.com/turnstile/v0/siteverify');
    return Response.json({success:true,hostname:'example.com',action});
  });
  assert.equal((await submit({},{})).status,503);
  assert.equal((await submit({name:' '})).status,400);
  assert.equal((await submit({kind:'check'})).status,400);
  assert.equal((await submit({'cf-turnstile-response':''})).status,403);
  assert.equal((await submit({kind:'check',scale:'12'})).status,403);
  assert.equal(payloads.length,0);
  assert.equal((await submit({})).status,503);
  delivered=true;
  assert.equal((await submit({platform:'Mac'})).status,303);
  assert.deepEqual(payloads.at(-1).platform,['Mac']);
  action='check';
  assert.equal((await submit({kind:'check',scale:'12',cloud:'Both'})).status,303);
  assert.equal(payloads.at(-1).scale,'12');
  assert.ok(payloads.every(p => !('cf-turnstile-response' in p)));
});
