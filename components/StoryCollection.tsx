'use client';
import { useMemo, useState } from 'react';
import { publishedStories } from '../lib/content';
import { StoryCard } from './Photography';
export default function StoryCollection() {
  const [category,setCategory]=useState('All stories'); const [query,setQuery]=useState('');
  const categories=['All stories',...new Set(publishedStories.map(s=>s.category))];
  const filtered=useMemo(()=>publishedStories.filter(story=>(category==='All stories'||story.category===category)&&`${story.title} ${story.category} ${story.location||''}`.toLowerCase().includes(query.trim().toLowerCase())),[category,query]);
  const columnEnd = Math.ceil(filtered.length / 3);
  const middleEnd = Math.max(columnEnd, Math.floor(filtered.length * 2 / 3));
  const arranged = [...filtered];
  if (arranged.length > 4 && arranged.length === publishedStories.length) {
    [arranged[1], arranged[columnEnd]] = [arranged[columnEnd], arranged[1]];
    [arranged[2], arranged[4]] = [arranged[4], arranged[2]];
  }
  const columns = [
    arranged.slice(0, columnEnd),
    arranged.slice(columnEnd, middleEnd),
    arranged.slice(middleEnd),
  ];
   function reset(){setCategory('All stories');setQuery('');}
  return <section id="story-collection" className="portfolio" aria-label="Photographic story collection"><div className="collection-controls"><div className="filters" aria-label="Filter stories by category">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="search-box"><label className="sr-only" htmlFor="story-search">Search stories by title, category, or location</label><input id="story-search" type="search" placeholder="Find a story, a feeling, a place…" value={query} onChange={e=>setQuery(e.target.value)} /><span aria-hidden="true">⌕</span></div></div><p className="results-count" aria-live="polite" aria-atomic="true">{filtered.length} {filtered.length===1?'story':'stories'} to explore{category!=='All stories'?` · ${category}`:''}{query?` · “${query}”`:''}</p>{filtered.length?<div className="portfolio-grid story-masonry">{columns.filter(column => column.length).map(column => <div key={column[0].slug} className="story-masonry-column">{column.map(story => <StoryCard key={story.slug} story={story} index={filtered.indexOf(story)} />)}</div>)}</div>:<div className="empty-state"><span className="eyebrow">A page still waiting to be found</span><h2>No stories here just yet.</h2><p>Try another word or explore the whole collection.</p><button className="button" onClick={reset}>Reset filters <span aria-hidden="true">↗</span></button></div>}</section>;
}






