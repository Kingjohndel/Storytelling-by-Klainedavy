import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

const source = await readFile(new URL('../frontend/components/BackgroundFilm.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;

for (const mode of ['normal', 'reduced motion', 'save data']) test(`background films load only when visible: ${mode}`, () => {
  let intersect, effect, plays = 0, pauses = 0, downloads = 0;
  const listeners = new Map();
  const video = {
    getAttribute() { return this.currentSrc || null; },
    set src(value) { this.currentSrc = value; downloads++; },
    play() { plays++; return Promise.resolve(); }, pause() { pauses++; },
  };
  const motion = { matches: mode === 'reduced motion', addEventListener() {}, removeEventListener() {} };
  const document = { hidden: false, addEventListener: (name, fn) => listeners.set(name, fn), removeEventListener: name => listeners.delete(name) };
  const react = { useState: initial => [initial, () => {}], createElement: (tag, props, ...children) => ({ tag, props, children }), useRef: () => ({ current: video }), useEffect: fn => { effect = fn; } };
  let disconnected = false;
  const context = { React: react, exports: {}, require: () => react, document,
    navigator: { connection: { saveData: mode === 'save data' } }, matchMedia: () => motion,
    IntersectionObserver: class { constructor(fn) { intersect = fn; } observe() {} disconnect() { disconnected = true; } },
  };
  vm.runInNewContext(compiled, context);
  const tree = context.exports.default({ clip: 'opening-romance', className: 'hero-photo' });
  assert.equal(tree.props.preload, 'none');
  assert.equal(tree.props.src, undefined);
  const cleanup = effect();
  assert.equal(downloads, 0);
  intersect([{ isIntersecting: true, intersectionRatio: .05 }]);
  assert.equal(downloads, 0);
  intersect([{ isIntersecting: true, intersectionRatio: .25 }]);
  assert.equal(downloads, mode === 'normal' ? 1 : 0);
  assert.equal(plays, mode === 'normal' ? 1 : 0);
  document.hidden = true;
  listeners.get('visibilitychange')();
  assert.ok(pauses > 0);
  document.hidden = false;
  intersect([{ isIntersecting: false }]);
  assert.equal(plays, mode === 'normal' ? 1 : 0);
  cleanup();
  assert.equal(disconnected, true);
  assert.equal(listeners.size, 0);
});
test('photo deck advances only while it is on screen', async () => {
  const source = await readFile(new URL('../frontend/components/IntroDeck.tsx', import.meta.url), 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.React } }).outputText;
  let effect, intersect, timer, updates = 0;
  const document = { hidden: false, addEventListener() {}, removeEventListener() {} };
  const react = {
    createElement: () => ({}), useRef: () => ({ current: {} }), useEffect: fn => { effect = fn; },
    useState: initial => [initial, next => { if (typeof next === 'function') updates++; }],
  };
  const context = { React: react, exports: {}, document,
    require: name => name === 'react' ? react : { Photo() {} },
    window: { matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }), clearInterval() { timer = undefined; }, setInterval(fn) { timer = fn; return 1; } },
    IntersectionObserver: class { constructor(fn) { intersect = fn; } observe() {} disconnect() {} },
  };
  vm.runInNewContext(code, context);
  context.exports.default();
  const cleanup = effect();
  assert.equal(timer, undefined);
  intersect([{ isIntersecting: true }]);
  timer();
  assert.equal(updates, 1);
  intersect([{ isIntersecting: false }]);
  assert.equal(timer, undefined);
  cleanup();
});
