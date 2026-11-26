'use client';

import { useRef, useState, type CSSProperties } from 'react';
import styles from './WeddingFilms.module.css';

const films = [
  ['Mr. Abel & Mrs. Mylene', 'mr-abel-mrs-mylene'],
  ['Ian & Celine', 'ian-celine'],
  ['Bon & Sarah', 'bon-sarah'],
  ['Ralph & Jayneth', 'ralph-jayneth'],
  ['Gian & Kath', 'gian-kath'],
];

const wrap = (index: number) => (index + films.length) % films.length;
const offset = (index: number, active: number) => wrap(index - active + 2) - 2;

export default function WeddingFilms() {
  const [{ active, previous }, setSelection] = useState({ active: 4, previous: 4 });
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [drag, setDrag] = useState(0);
  const [buffering, setBuffering] = useState(false);
  const playbackPositions = useRef(new Map<number, number>());
  const video = useRef<HTMLVideoElement>(null);
  const gesture = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);

  function select(index: number) {
    if (wrap(index) === active) return;
    if (video.current) {
      playbackPositions.current.set(active, video.current.currentTime);
      video.current.pause();
    }
    setBuffering(false);
    setPlaying(false);
    setFailed(false);
    setSelection({ active: wrap(index), previous: active });
  }

  return (
    <section id="wedding-films" className={`interlude ${styles.section}`} aria-labelledby="wedding-films-title"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if ((event.target as HTMLElement).closest('video, a')) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        select(active + (event.key === 'ArrowRight' ? 1 : -1));
      }}>
      <header className={styles.heading}>
        <span className={`eyebrow ${styles.eyebrow}`}>UNSCRIPTED. UNFORGETTABLE.</span>
        <h2 id="wedding-films-title">
          <span>THIS IS WHERE YOUR MOMENTS</span>{' '}
          <span>BECOME SOMETHING <em>Timeless.</em></span>
        </h2>
      </header>
      <div className={styles.stage} data-dragging={drag !== 0} data-playing={playing}
        style={{ '--drag': `${drag}px` } as CSSProperties}
        onPointerDown={event => {
          suppressClick.current = false;
          if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest('video, a')) return;
          gesture.current = { x: event.clientX, y: event.clientY };
          (event.target as HTMLElement).setPointerCapture(event.pointerId);
        }}
        onPointerMove={event => {
          if (!gesture.current) return;
          const dx = event.clientX - gesture.current.x;
          if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(event.clientY - gesture.current.y)) {
            suppressClick.current = true;
            setDrag(Math.max(-110, Math.min(110, dx * .65)));
          }
        }}
        onPointerUp={event => {
          const start = gesture.current;
          gesture.current = null;
          setDrag(0);
          if (!start) return;
          const dx = event.clientX - start.x;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(event.clientY - start.y) * 1.3) {
            suppressClick.current = true;
            select(active + (dx < 0 ? 1 : -1));
          }
        }}
        onPointerCancel={() => { gesture.current = null; setDrag(0); }}
        onLostPointerCapture={() => { gesture.current = null; setDrag(0); }}
        onClickCapture={event => {
          if (!suppressClick.current || event.detail === 0) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}>
        {films.map(([name, slug], index) => {
          const position = offset(index, active);
          const oldPosition = offset(index, previous);
          const crossesEdge = position * oldPosition < 0 && Math.abs(position - oldPosition) > 2;
          const source = `/media/carousel/${slug}-carousel-1080p`;
          const isActive = position === 0;
          return (
            <figure className={styles.card} data-position={position} data-crosses-edge={crossesEdge || undefined} key={slug}
              inert={Math.abs(position) === 2} aria-hidden={Math.abs(position) === 2 || undefined}
              style={{ '--position': position, '--distance': Math.abs(position) } as CSSProperties}>
              <div className={styles.frame}>
                {isActive && playing ? (
                  <>
                  <video ref={video} src={`${source}.mp4`} poster={`${source}.webp`}
                    controls autoPlay playsInline preload="metadata" aria-label={name}
                    onLoadedMetadata={event => {
                      const position = playbackPositions.current.get(index) ?? 0;
                      if (position < event.currentTarget.duration) event.currentTarget.currentTime = position;
                    }}
                    onWaiting={() => setBuffering(true)}
                    onPlaying={() => setBuffering(false)}
                    onEnded={() => {
                      playbackPositions.current.delete(index);
                      setBuffering(false);
                      setPlaying(false);
                    }}
                    onError={() => { setBuffering(false); setPlaying(false); setFailed(true); }} />
                  {buffering && <span className={styles.loading} role="status">Loading film…</span>}
                  </>
                ) : (
                  <button type="button" className={styles.poster}
                    aria-label={isActive ? `Play ${name}` : `Select ${name}`}
                    onClick={() => {
                      if (isActive) { setFailed(false); setBuffering(true); setPlaying(true); }
                      else select(index);
                    }}>
                    <img src={`${source}.webp`} alt="" draggable={false} loading="lazy" width="960" height="540" />
                    <span className={styles.play} aria-hidden="true" />
                  </button>
                )}
              </div>
              <figcaption>{name}</figcaption>
              {isActive && failed && <p role="status">Playback failed. <a href={`${source}.mp4`}>Open the film</a></p>}
            </figure>
          );
        })}
      </div>
      <div className={styles.navigation}>
        <button type="button" className="carousel-arrow" aria-label="Previous film" onClick={() => select(active - 1)}>←</button>
        <div className={styles.dots}>
          {films.map(([name, slug], index) => (
            <button key={slug} type="button" aria-label={`Select ${name}`}
              aria-current={index === active ? 'true' : undefined} onClick={() => select(index)} />
          ))}
        </div>
        <button type="button" className="carousel-arrow" aria-label="Next film" onClick={() => select(active + 1)}>→</button>
      </div>
      <span className="sr-only" aria-live="polite">{films[active][0]}, {active + 1} of {films.length}</span>
    </section>
  );
}
