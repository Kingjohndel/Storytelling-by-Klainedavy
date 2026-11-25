'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Photo } from './Photography';

const photos = [
  { file: 'intro-deck/wedding-rings', alt: 'Newlyweds smiling and showing their wedding rings' },
  { file: 'intro-deck/ralph-jayneth', alt: 'Ralph and Jayneth touch foreheads beneath a golden veil' },
  { file: 'intro-deck/gian-kath', alt: 'Gian and Kath holding hands beneath a white archway on their wedding day' },
  { file: 'intro-deck/forehead-kiss', alt: 'A couple in white sharing a forehead kiss' },
  { file: 'intro-deck/garden-fence', alt: 'A couple smiling at each other over a white garden fence', fit: 'contain' },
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
        style={{ '--depth': depth, '--card-count': photos.length, '--photo-fit': photo.fit } as CSSProperties}
        aria-label="Show next photograph"
        onClick={event => {
          setDeck(({ active }) => ({ active: (active + 1) % photos.length, leaving: active }));
          if (event.detail) event.currentTarget.blur();
        }}>
        <Photo photo={photo} />
      </button>;
    })}
    <figcaption>All the ways a day becomes yours.</figcaption>
  </figure>;
}
