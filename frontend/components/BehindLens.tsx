'use client';
import { useEffect, useRef, useState } from 'react';
import { behindLens, imagePath } from '../lib/content';
import { Photo } from './Photography';

export default function BehindLens() {
  const [{ index, previous, direction }, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const [hovered, setHovered] = useState(false);
  const section = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slides = behindLens.slides;
  const slide = slides[index];
  function move(step: number) {
    setSlide(({ index }) => ({
      index: (index + step + slides.length) % slides.length,
      previous: index,
      direction: step,
    }));
  }
  useEffect(() => {
    const element = section.current;
    if (!element || hovered || slides.length < 2) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        if (!document.hidden && !motion.matches && !element.contains(document.activeElement)) {
          move(1);
        }
      }, 6500);
    });
    observer.observe(element);
    return () => { observer.disconnect(); window.clearInterval(timer); };
  }, [hovered, index, slides.length]);

  return <section ref={section} className="lens-journal" data-header-media aria-labelledby="lens-title" aria-roledescription="carousel"
    onKeyDown={event => { if ((event.target as HTMLElement).closest('video')) return; if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}
    onTouchStart={event => { const point = event.touches[0]; touch.current = point ? { x: point.clientX, y: point.clientY } : null; }}
    onTouchEnd={event => { const point = event.changedTouches[0]; const start = touch.current; touch.current = null; if (!point || !start || (event.target as HTMLElement).closest('a,button,video')) return; const dx = point.clientX - start.x; const dy = point.clientY - start.y; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1); }}>
    <div className="lens-backdrop" aria-hidden="true"><Photo key={slide.image.file} photo={slide.image} /></div>
    {behindLens.videoSrc && <video className="lens-film" controls playsInline muted loop preload="none" poster={imagePath(slides[0].image.file)} aria-label="Behind the Lens highlight film"><source src={behindLens.videoSrc} type="video/mp4" /></video>}
    <div className="lens-shade" />
    <div className="lens-content">
      <header className="lens-heading"><h2 id="lens-title">A thoughtful eye.<br /><em>A human connection.</em></h2></header>
      <div className="lens-stage" data-direction={direction > 0 ? 'next' : 'previous'}>
        {slides.map((item, i) => (
          <div className="lens-slide" key={item.title}
            data-phase={i === index ? previous === -1 ? 'initial' : 'incoming' : i === previous ? 'outgoing' : 'hidden'}
            inert={i !== index} aria-hidden={i !== index} role="group" aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${item.title}`}>
            <figure onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(true); }} onPointerLeave={() => setHovered(false)}>
              <Photo photo={item.image} />
              <figcaption>Visual study · the approach behind the photographs</figcaption>
            </figure>
            <div className="lens-note">
              <span className="eyebrow">{item.label}</span><h3>{item.title}</h3><p>{item.text}</p>
              <a className="text-link" href="/about">Go behind the lens <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        ))}
      </div>
      <div className="lens-controls"><span className="lens-count" aria-live={hovered ? "polite" : "off"} aria-atomic="true">{String(index + 1).padStart(2, '0')} <span aria-hidden="true">/</span> {String(slides.length).padStart(2, '0')}<span className="sr-only"> — {slide.title}</span></span><div className="lens-arrows"><button type="button" aria-label="Previous Behind the Lens slide" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next Behind the Lens slide" onClick={() => move(1)}>→</button></div></div>
    </div>
  </section>;
}



