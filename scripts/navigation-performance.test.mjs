import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

async function compile(file) {
  return ts.transpileModule(await readFile(new URL(`../frontend/components/${file}`, import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
}

test('header changes contrast at media boundaries without scroll listeners or repeated measurements', async () => {
  const effects = [], states = [], events = [];
  let state = 0, refs = 0, callback, reads = 0, disconnected = false;
  const media = { getBoundingClientRect() { reads++; return { width: 1200, left: 0 }; } };
  const header = { getBoundingClientRect() { reads++; return { top: 0, height: 100 }; } };
  const react = {
    createElement: () => ({}), useRef: () => ({ current: refs++ === 0 ? header : null }),
    useEffect: fn => effects.push(fn), useState: initial => { const i = state++; states[i] = initial; return [initial, next => { states[i] = next; }]; },
  };
  const context = { React: react, exports: {},
    require: name => name === 'react' ? react : name === 'next/navigation' ? { usePathname: () => '/' } : name === 'next/link' ? { default() {} } : { business: {} },
    window: { addEventListener: name => events.push(name), removeEventListener() {} },
    document: { querySelectorAll: () => [media], documentElement: { clientWidth: 1200, clientHeight: 800 } },
    IntersectionObserver: class { constructor(fn) { callback = fn; } observe() {} disconnect() { disconnected = true; } },
    ResizeObserver: class { observe() {} disconnect() {} },
    requestAnimationFrame() {}, cancelAnimationFrame() {},
  };
  vm.runInNewContext(await compile('SiteChrome.tsx'), context);
  context.exports.Header();
  const cleanup = effects[1]();
  assert.deepEqual(events, ['resize']);
  const measured = reads;
  callback([{ target: media, isIntersecting: true }]);
  assert.equal(states[1], true);
  callback([{ target: media, isIntersecting: false }]);
  assert.equal(states[1], false);
  assert.equal(reads, measured);
  cleanup();
  assert.equal(disconnected, true);
});

test('contact button uses native navigation without delaying the click', async () => {
  let prevented = false, flying = false;
  const react = {
    createElement: (tag, props) => ({ tag, props }), useEffect() {},
    useState: () => [false, value => { flying = value; }],
  };
  const context = { React: react, exports: {},
    require: name => name === 'react' ? react : { default() {} },
    window: { matchMedia: () => ({ matches: false }) },
  };
  vm.runInNewContext(await compile('InvitationButton.tsx'), context);
  const button = context.exports.default();
  button.props.onClick({ button: 0, preventDefault() { prevented = true; } });
  assert.equal(prevented, false);
  assert.equal(flying, true);
  assert.equal(button.tag, 'a');
  assert.equal(button.props.href, '/inquire');
});
