'use client';

import { useRef, useState, type CSSProperties } from 'react';
import styles from './BehindLens.module.css';

const testimonials = [
  {
    name: 'Dhenize & Eejay',
    file: 'dhenize-eejay',
    frame: [940, 788, 115, 173, 309, 355],
    quote: 'Thank you kuya! Di ako nagkamali. Sobrang light lang ng energy, happy happy langggg, katulad ng mga gusto namin, candid shots 😍 My fiancé and I loved the output❤️',
  },
  {
    name: 'Mr. Abel & Mrs. Mylene Dimaun',
    file: 'abel-mylene',
    frame: [755, 477, 27, 25, 304, 349],
    quote: 'Goodmorning po❤️ nakita po namin yung mga pictures namin mag asawa, sobra namin na appreciate yung effort nyo at talaga naman iba ung quality🥰 ngayon lang din namin na-experience yung ganito na may pictorial para sa pre-nup, kahit di namin alam gagawin nanjan kayo para mag guide sa aming dalawa, at sobrang hands on nyo din at mababait☺️ Thankyou po!!!❤️❤️❤️',
  },
  {
    name: 'Yasi Garcia',
    file: 'yasi-garcia',
    frame: [767, 502, 32, 39, 305, 347],
    quote: 'Hi po 🙂 Thank you po sa time, effort at help sa posing sa wedding shoot namin, salamat po sa pagpapatawa para gumanda ang shoot😊🙏 appreciated po bawat gawa niyo❤️ Thank you po ulit and God bless! 😇',
  },
];

export default function BehindLens() {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const touch = useRef<{ x: number; y: number } | null>(null);
  const slide = testimonials[index];
  const [width, height, x, y, cropWidth, cropHeight] = slide.frame;
  const crop = {
    '--source-width': `${width / cropWidth * 100}%`,
    '--source-left': `${-x / cropWidth * 100}%`,
    '--source-top': `${-y / cropHeight * 100}%`,
    '--portrait-ratio': `${cropWidth} / ${cropHeight}`,
    '--slide-direction': direction,
  } as CSSProperties;

  function move(step: number) {
    setSlide(({ index }) => ({
      index: (index + step + testimonials.length) % testimonials.length,
      direction: step,
    }));
  }

  const image = `/images/testimonials/${slide.file}.webp`;

  return (
    <section
      className={styles.section}
      data-header-media
      aria-label="Testimonials"
      aria-roledescription="carousel"
      onKeyDown={event => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          move(event.key === 'ArrowRight' ? 1 : -1);
        }
      }}
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchCancel={() => { touch.current = null; }}
      onTouchEnd={event => {
        const start = touch.current;
        touch.current = null;
        if (!start || (event.target as HTMLElement).closest('button')) return;
        const point = event.changedTouches[0];
        const dx = point.clientX - start.x;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(point.clientY - start.y) * 1.5) {
          move(dx < 0 ? 1 : -1);
        }
      }}
    >
      <div className={styles.backdrop} key={slide.file} aria-hidden="true" style={crop}>
        <div className={styles.backdropFrame}><img src={image} alt="" loading="lazy" /></div>
      </div>
      <div className={styles.layout}>
        <div className={styles.slide} key={slide.file} style={crop}>
          <div className={styles.portrait}><img src={image} alt={slide.name} loading="lazy" decoding="async" width={width} height={height} /></div>
          <div className={styles.copy}>
            <h2>{slide.name}</h2>
            <blockquote>{slide.quote}</blockquote>
          </div>
        </div>
        <div className={styles.controls}>
          <button type="button" className="carousel-arrow" aria-label="Previous testimonial" onClick={() => move(-1)}><span aria-hidden="true">←</span></button>
          <button type="button" className="carousel-arrow" aria-label="Next testimonial" onClick={() => move(1)}><span aria-hidden="true">→</span></button>
          <span className={styles.count} aria-live="polite" aria-atomic="true">
            {index + 1} / {testimonials.length}<span className="sr-only"> — {slide.name}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
