'use client';
import { useEffect, useRef } from 'react';

export default function BackgroundFilm({ clip, className, src, poster }: { clip?: string; className: string; src?: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    function sync() {
      if (visible && !document.hidden && !motion.matches && !connection?.saveData) {
        const source = src || `/media/${clip}.mp4`;
        if (video.getAttribute('src') !== source) video.src = source;
        video.play().catch(() => {});
      }
      else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .1;
      sync();
    }, { threshold: .1 });
    observer.observe(video);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => { observer.disconnect(); motion.removeEventListener('change', sync); document.removeEventListener('visibilitychange', sync); video.pause(); };
  }, [clip, src]);
  return <video ref={ref} className={className} muted loop playsInline preload="none" poster={poster || `/media/${clip}.jpg`} aria-hidden="true" />;
}
