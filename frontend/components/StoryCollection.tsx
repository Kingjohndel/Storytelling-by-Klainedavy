'use client';
import { useMemo, useState, useSyncExternalStore } from 'react';
import { publishedStories } from '../lib/content';
import { photoDimensions } from '../lib/story-layout';
import { featuredStoryPhoto } from '../lib/content';
import { StoryCard } from './Photography';
const subscribeToColumns = (update: () => void) => {
  const queries = [matchMedia('(max-width: 560px)'), matchMedia('(max-width: 900px)')];
  queries.forEach(query => query.addEventListener('change', update));
  return () => queries.forEach(query => query.removeEventListener('change', update));
};
const columnCount = () => innerWidth <= 560 ? 1 : innerWidth <= 900 ? 2 : 3;
export default function StoryCollection() {
  const [category,setCategory]=useState('All stories'); const [query,setQuery]=useState('');
  const categories=['All stories','Wedding','Prenup'];
  const filtered=useMemo(()=>publishedStories.filter(story=>(category==='All stories'||story.category===category)&&`${story.title} ${story.category} ${story.location||''}`.toLowerCase().includes(query.trim().toLowerCase())),[category,query]);
  const count = useSyncExternalStore(subscribeToColumns, columnCount, () => 3);
  const columns = Array.from({ length: count }, () => [] as typeof filtered);
  const heights = Array.from({ length: count }, () => 0);
  for (const story of filtered) {
    const shortest = heights.indexOf(Math.min(...heights));
    columns[shortest].push(story);
    const { width, height } = photoDimensions(featuredStoryPhoto(story).file);
    heights[shortest] += height / width + 0.025;
  }
   function reset(){setCategory('All stories');setQuery('');}
  return <section id="story-collection" className="portfolio" aria-label="Photographic story collection"><div className="collection-controls"><div className="filters" aria-label="Filter stories by category">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="search-box"><label className="sr-only" htmlFor="story-search">Search stories by title, category, or location</label><input id="story-search" type="search" placeholder="Find a story, a feeling, a place…" value={query} onChange={e=>setQuery(e.target.value)} /><span aria-hidden="true">⌕</span></div></div><p className="results-count" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length===1?'story':'stories'} to explore{category!=='All stories'?` · ${category}`:''}{query?` · “${query}”`:''}</p>{filtered.length?<div className="portfolio-grid story-masonry" style={{ gridTemplateColumns: `repeat(${Math.min(count, filtered.length)}, minmax(0, 1fr))` }}>{columns.filter(column => column.length).map(column => <div key={column[0].slug} className="story-masonry-column">{column.map(story => <StoryCard key={story.slug} story={story} index={filtered.indexOf(story)} />)}</div>)}</div>:<div className="empty-state"><span className="eyebrow">A page still waiting to be found</span><h2>No stories here just yet.</h2><p>Try another word or explore the whole collection.</p><button className="button" onClick={reset}>Reset filters <span aria-hidden="true">↗</span></button></div>}</section>;
}






