import assets from '../ASSET-SOURCES.json';
import type { Story } from './content';

const dimensions = new Map(assets.assets.map(asset => [asset.name, { width: asset.width, height: asset.height }]));
export const photoDimensions = (file: string) => dimensions.get(file) ?? { width: 1600, height: 1067 };

// Keep reading order and complete photographs, pairing a leftover with the next spread.
export function galleryRows(story: Story): number[][] {
  const rows: number[][] = [];
  let pending: number[] = [];
  story.photographs.forEach((photo, index) => {
    if (pending.length && story.chapters?.some(chapter => chapter.before === index)) {
      rows.push(pending);
      pending = [];
    }
    if (pending.length) {
      rows.push([...pending, index]);
      pending = [];
    } else if (photo.layout === 'paired' || photo.layout === 'portrait') {
      pending = [index];
    } else {
      rows.push([index]);
    }
  });
  if (pending.length) rows.push(pending);
  return rows;
}
