'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Photo } from './Photography';

const photos = [
  { file: 'gian-kath.svg', alt: 'Gian and Kath holding hands beneath a white archway on their wedding day' },
  { file: 'bon-sarah/bon-sarah27.svg', alt: 'Sarah with a white parasol beneath flowering branches' },
  { file: 'marvin-fara-joy/marvin-fara-joy28.svg', alt: 'Marvin and Fara Joy kissing at their ceremony' },
  { file: 'gian-kath/gian-kath14.svg', alt: 'Kath seated in a white chair holding her bouquet' },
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
