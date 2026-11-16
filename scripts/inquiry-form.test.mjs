import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';
import * as inquiry from '../frontend/lib/inquiry.ts';

const source = await readFile(new URL('../frontend/components/InquiryForm.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;

for (const outcome of ['success', 'rejection', 'activation']) test(`direct delivery handles ${outcome} without duplicate requests`, async () => {
  const states = [], refs = [];
  let sent;
  let stateIndex = 0, refIndex = 0, timer, cleared = false, calls = 0, finish;
  const pending = new Promise(resolve => { finish = resolve; });
  const react = {
    createElement: (type, props, ...children) => ({ type, props, children }),
    useEffect() {},
    useRef(initial) { const i = refIndex++; return refs[i] ||= { current: initial }; },
    useState(initial) {
      const i = stateIndex++;
      if (!(i in states)) states[i] = i === 1 ? true : initial;
      return [states[i], next => { states[i] = typeof next === 'function' ? next(states[i]) : next; }];
    },
  };
  const context = {
    React: react, exports: {}, require: name => name === 'react' ? { ...react, default: react } : inquiry,
    window: { setTimeout(fn) { timer = fn; return 1; }, clearTimeout() { cleared = true; } },
    FormData: class { constructor() { return Object.entries({ name: 'Test Couple', email: 'test@example.com', type: 'Wedding', preferredDate: '', location: '', message: 'A wedding story with family and friends.', website: '' })[Symbol.iterator](); } },
    AbortSignal, Date, requestAnimationFrame: fn => fn(),
    fetch: async (url, options) => {
      calls++;
      if (url === '/api/inquiry') return Response.json({ submission: { name: 'Test Couple', email: 'test@example.com', message: 'Prepared inquiry' } });
      assert.equal(url, 'https://formsubmit.co/ajax/kingjohndel@gmail.com');
      sent = JSON.parse(options.body);
      return pending;
    },
  };
  vm.runInNewContext(compiled, context);
  const render = () => { stateIndex = 0; refIndex = 0; return context.exports.default(); };
  const root = render();
  let resets = 0;
  const event = { preventDefault() {}, currentTarget: { reset() { resets++; } } };
  const first = root.props.onSubmit(event);
  await root.props.onSubmit(event);
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls, 2);
  assert.equal(sent.email, 'test@example.com');
  timer();
  assert.equal(states[3].kind, 'submitting');
  assert.match(states[3].message, /taking longer/);
  finish(outcome === 'success' ? Response.json({ success: 'true' }) : outcome === 'activation' ? Response.json({ success: 'false', message: 'This form needs Activation.' }) : Response.json({ error: 'Service unavailable' }, { status: 500 }));
  await first;
  assert.equal(cleared, true);
  assert.equal(resets, outcome === 'success' ? 1 : 0);
  assert.equal(states[3].kind, outcome === 'success' ? 'success' : 'error');
  if (outcome === 'activation') assert.match(states[3].message, /activation/);
  const updated = render();
  assert.equal(updated.children.flat().some(child => child?.type === 'section' && child.props.className === 'inquiry-fallback'), outcome !== 'success');
});

