import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { validateInquiry, passesSpamChecks } from '../frontend/lib/inquiry.ts';

const valid = () => ({
  name: 'Alex Rivera',
  email: 'alex@example.com',
  type: 'Let’s talk about it',
  preferredDate: '2027-02-28',
  location: 'To be discussed',
  message: 'I would love to talk about photographs of a meaningful occasion.',
  website: '',
  startedAt: Date.now() - 2500,
});

test('accepts Unicode and optional blank details, trimming surrounding whitespace', () => {
  const result = validateInquiry({ ...valid(), name: '  张华  ', preferredDate: '', location: '' });
  assert.equal(result.ok, true);
  assert.equal(result.values.name, '张华');
});

test('rejects missing fields and non-string values', () => {
  const result = validateInquiry({ name: ['not', 'a', 'name'], email: 12 });
  assert.equal(result.ok, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.type);
  assert.ok(result.errors.message);
});

test('rejects invalid calendar dates, oversized text and header injection', () => {
  const result = validateInquiry({
    ...valid(),
    preferredDate: '2027-02-30',
    location: 'x'.repeat(201),
    email: 'alex@example.com\r\nBcc: other@example.com',
  });
  assert.equal(result.ok, false);
  assert.ok(result.errors.preferredDate);
  assert.ok(result.errors.location);
  assert.ok(result.errors.email);
});

test('preserves message paragraphs and rejects control characters', () => {
  const message = 'A story worth telling.\r\nA second paragraph with more details.';
  const result = validateInquiry({ ...valid(), message });
  assert.equal(result.ok, true);
  assert.equal(result.values.message, message.replace(/\r\n/g, '\n'));
  assert.equal(validateInquiry({ ...valid(), message: message + '\u0000' }).ok, false);
});

test('spam checks reject honeypots, rapid fills, future and stale timestamps', () => {
  const now = Date.now();
  assert.equal(passesSpamChecks({ website: '', startedAt: now - 2000 }, now), true);
  for (const input of [
    { website: 'spam', startedAt: now - 2000 },
    { website: '', startedAt: now - 10 },
    { website: '', startedAt: now + 1000 },
    { website: '', startedAt: now - 86_400_001 },
    { website: '', startedAt: 'yesterday' },
    null,
  ]) assert.equal(passesSpamChecks(input, now), false);
});

// Test the actual route without a Cloudflare runtime or any real email provider.
// Only the runtime env import and source alias are replaced in memory.
const project = resolve(import.meta.dirname, '..');
let routeSource = await readFile(resolve(project, 'backend/inquiry.ts'), 'utf8');
routeSource = routeSource.replace('"../frontend/lib/inquiry"', JSON.stringify(pathToFileURL(resolve(project, 'frontend/lib/inquiry.ts')).href));
const compiled = stripTypeScriptTypes(routeSource);
const route = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`);

let ip = 0;
function request(payload = valid(), headers = {}) {
  return new Request('https://journal.example/api/inquiry', {
    method: 'POST',
    headers: {
      origin: 'https://journal.example',
      'content-type': 'application/json',
      'cf-connecting-ip': `192.0.2.${++ip}`,
      ...headers,
    },
    body: typeof payload === 'string' ? payload : JSON.stringify(payload),
  });
}

test('FormSubmit is available without Gmail credentials', async () => {
  assert.deepEqual(await (await route.GET()).json(), { available: true });
});

test('route rejects foreign origin, non-JSON, invalid body, oversize and spam before delivery', async () => {
  assert.equal((await route.POST(request(valid(), { origin: 'https://other.example' }))).status, 403);
  assert.equal((await route.POST(request(valid(), { 'content-type': 'text/plain' }))).status, 415);
  assert.equal((await route.POST(request('{broken json'))).status, 400);
  assert.equal((await route.POST(request('x'.repeat(16_385)))).status, 413);
  assert.equal((await route.POST(request({ ...valid(), email: 'invalid' }))).status, 422);
  assert.equal((await route.POST(request({ ...valid(), website: 'bot' }))).status, 400);
});

test('server validates and prepares every field without contacting the email service', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = () => { throw new Error('Server must not relay delivery'); };
  try {
    const payload = { ...valid(), message: 'Our wedding story — salamat, José! We would love photographs.' };
    const response = await route.POST(request(payload));
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, undefined);
    for (const [key, value] of Object.entries({ name: payload.name, email: payload.email, 'Session or event': payload.type, 'Preferred date': payload.preferredDate, Location: payload.location, message: payload.message, _replyto: payload.email })) assert.equal(body.submission[key], value);
  } finally { globalThis.fetch = originalFetch; }
});

test('rate limiting stops a sixth preparation attempt from the same IP', async () => {
  for (let i = 0; i < 5; i++) assert.equal((await route.POST(request(valid(), { 'cf-connecting-ip': '198.51.100.1' }))).status, 200);
  assert.equal((await route.POST(request(valid(), { 'cf-connecting-ip': '198.51.100.1' }))).status, 429);
});

test('hosting proxy hostname accepts the real same-origin page only', async () => {
  const payload = valid();
  const make = origin => new Request('https://internal.example/api/inquiry', {
    method: 'POST', headers: { origin, host: 'journal.example', 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.42' }, body: JSON.stringify(payload),
  });
  assert.equal((await route.POST(make('https://journal.example'))).status, 200);
  assert.equal((await route.POST(make('https://other.example'))).status, 403);
});
