import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import vm from 'node:vm';
import ts from 'typescript';

const root = new URL('../frontend/', import.meta.url);
const assets = JSON.parse(await readFile(new URL('ASSET-SOURCES.json', root), 'utf8'));
const content = { exports: {} };
vm.runInNewContext(ts.transpileModule(await readFile(new URL('lib/content.ts', root), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, content);
const context = { exports: {}, require: () => ({ default: assets }) };
vm.runInNewContext(ts.transpileModule(await readFile(new URL('lib/story-layout.ts', root), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, context);
const { galleryRows, photoDimensions } = context.exports;
const { publishedStories, featuredStoryPhoto, imagePath } = content.exports;

test('every story keeps all photographs in reading order, with valid dimensions and files', async () => {
  for (const story of publishedStories) {
    const rows = galleryRows(story);
    assert.deepEqual(Array.from(rows.flat()), Array.from(story.photographs, (_, index) => index));
    for (const row of rows) assert.ok(row.length >= 1 && row.length <= 2);
    for (const photo of [story.cover, ...story.photographs]) {
      const size = photoDimensions(photo.file);
      assert.ok(size.width > 0 && size.height > 0);
      assert.ok(assets.assets.some(asset => asset.name === photo.file), `Missing dimensions: ${photo.file}`);
      await access(new URL(`public${imagePath(photo.file)}`, root));
      if (!photo.file.endsWith('.svg')) await access(new URL(`public${imagePath(photo.file, 'small')}`, root));
    }
  }
});

test('Ezer & Fallen uses the requested cover and includes all 73 supplied gallery images', () => {
  const story = publishedStories.find(story => story.slug === 'ezer-fallen');
  assert.equal(story.photographs.length, 73);
  assert.equal(featuredStoryPhoto(story).file, 'ezer-fallen/cover');
  assert.equal(new Set(story.photographs.map(photo => photo.file)).size, 73);
});

test('a lone paired photo fills a row with the next spread without crossing a chapter', () => {
  const photographs = [{ layout: 'paired' }, { layout: 'wide' }, { layout: 'portrait' }];
  assert.deepEqual(Array.from(galleryRows({ photographs }), row => Array.from(row)), [[0, 1], [2]]);
  assert.deepEqual(Array.from(galleryRows({ photographs, chapters: [{ before: 1 }] }), row => Array.from(row)), [[0], [1], [2]]);
});
