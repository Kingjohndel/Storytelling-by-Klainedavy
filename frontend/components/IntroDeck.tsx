'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Photo } from './Photography';

const photos = [
  {file:'couple',alt:'A couple facing each other beneath a veil'},
  {file:'hands',alt:'A hand brushing through tall grass'},
  {file:'film-toast',alt:'Wedding guests sharing a toast'},
  {file:'film-cliffs',alt:'A green coastal ridge overlooking the sea'},
];

export default function IntroDeck() {
  const [{ active, leaving }, setDeck] = useState({ active: 0, leaving: -1 });
  const deck = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number;
    let visible = false;
    function sync() {
      window.clearInterval(timer);
      if (visible && !hovered && !focused && !reduced.matches && !document.hidden) {
        timer = window.setInterval(() => setDeck(({ active }) => ({
          active: (active + 1) % photos.length,
          leaving: active,
        })), 4200);
      }
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    if (deck.current) observer.observe(deck.current);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [hovered, focused, active]);

  return <figure ref={deck} className="intro-deck-photos"
    onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }}
    onPointerLeave={() => setHovered(false)}
    onFocusCapture={() => setFocused(true)}
    onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    {photos.map((photo, index) => {
      const depth = (index - active + photos.length) % photos.length;
      return <button type="button" key={photo.file} className="intro-deck-card"
        data-depth={depth} data-leaving={index === leaving || undefined}
        style={{ '--depth': depth } as CSSProperties}
        aria-label={depth === 0 ? 'Show next photograph' : 'Show photograph: ' + photo.alt}
        onClick={event => {
          setDeck(({ active }) => ({ active: index === active ? (active + 1) % photos.length : index, leaving: active }));
          if (event.detail) event.currentTarget.blur();
        }}>
        <Photo photo={photo} />
      </button>;
    })}
    <figcaption>All the ways a day becomes yours.</figcaption>
  </figure>;
}
