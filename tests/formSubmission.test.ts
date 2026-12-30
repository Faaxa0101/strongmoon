// Run offline with: node --import tsx --test tests/formSubmission.test.ts
import assert from 'node:assert/strict';
import test from 'node:test';
import { sendForm } from '../src/lib/formSubmission';

const payload = { email: 'forms@example.invalid', services: ['Local SEO', 'Web Design'] };

test('posts the original payload once to the correct intake with a readable response', async t => {
  const mockFetch = t.mock.method(globalThis, 'fetch', async () => new Response('OK'));
  const { signal } = new AbortController();
  assert.equal(await sendForm('contact', payload, signal), true);
  assert.equal(await sendForm('pilot', payload, signal), true);
  assert.equal(mockFetch.mock.callCount(), 2);

  const [contact, pilot] = mockFetch.mock.calls;
  assert.notEqual(contact.arguments[0], pilot.arguments[0]);
  for (const call of [contact, pilot]) {
    const [url, options] = call.arguments;
    assert.equal(new URL(String(url)).origin, 'https://script.google.com');
    assert.equal(options?.method, 'POST');
    assert.notEqual(options?.mode, 'no-cors');
    assert.equal(new Headers(options?.headers).get('Content-Type'), 'text/plain');
    assert.deepEqual(JSON.parse(String(options?.body)), payload);
    assert.equal(options?.signal, signal);
  }
});

test('accepts explicit text and JSON acknowledgments', async t => {
  let reply = '';
  t.mock.method(globalThis, 'fetch', async () => new Response(reply));
  for (reply of [' OK\n', 'Success', '{"success":true}', '{"result":"success"}', '{"status":"ok"}', '{"ok":true}']) {
    assert.equal(await sendForm('contact', payload, new AbortController().signal), true, reply);
  }
});

test('never treats an opaque, failed, or unrecognized response as receipt', async t => {
  let response: Response;
  const mockFetch = t.mock.method(globalThis, 'fetch', async () => response);
  const responses = [
    new Response('{"success":true}', { status: 503 }),
    new Response(null, { status: 204 }),
    new Response('<html>Sign in</html>'),
    new Response('{"result":"error"}'),
    new Response('{"success":false,"status":"ok"}'),
    new Response('{"ok":true,"error":"not saved"}'),
    new Response('{"message":"success"}'),
    new Response('invalid json'),
    Response.error(),
    Object.defineProperty(new Response('OK'), 'type', { value: 'opaque' }),
  ];
  for (response of responses) {
    assert.equal(await sendForm('contact', payload, new AbortController().signal), false);
  }
  assert.equal(mockFetch.mock.callCount(), responses.length);
});

test('does not silently retry a network failure that could have reached the server', async t => {
  const error = new TypeError('Network failure');
  const mockFetch = t.mock.method(globalThis, 'fetch', async () => { throw error; });
  await assert.rejects(sendForm('contact', payload, new AbortController().signal), error);
  assert.equal(mockFetch.mock.callCount(), 1);
});
