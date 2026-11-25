'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export default function CursorTrail() {
  const cursor = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const lastPoint = useRef<{ x: number; y: number; hover: boolean } | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    let container: HTMLElement = document.body;
    const enabled = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!enabled.matches || reducedMotion.matches) return;
    setHost(container);
    let pop: Animation | undefined;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let x = 0, y = 0;
    function hide() {
      pop?.cancel();
      lastPoint.current = null;
      document.documentElement.removeAttribute('data-plane-cursor');
      cursor.current?.removeAttribute('data-active');
      cursor.current?.removeAttribute('data-pressed');
      clearTimeout(timer); cancelAnimationFrame(frame); frame = 0;
    }
    function enterMedia(event: PointerEvent) {
      if (event.target instanceof Element && event.target.closest('video,.story-film-frame')) hide();
    }
    function move(event: PointerEvent) {
      const target = event.target as Element;
      if (document.fullscreenElement || !enabled.matches || event.pointerType !== 'mouse' || target.closest('video,.story-film-frame,:disabled,[aria-disabled=true]')) { hide(); return; }
      // Native dialogs occupy the top layer, so render the plane inside the active dialog.
      const nextHost = target.closest<HTMLElement>('dialog[open]') || document.body;
      if (container !== nextHost) { hide(); container = nextHost; setHost(nextHost); }
      x = event.clientX; y = event.clientY;
      lastPoint.current = { x, y, hover: Boolean(target.closest('a,button,summary,[role=button]')) };

      clearTimeout(timer);
      if (!frame) frame = requestAnimationFrame(() => {
        const node = cursor.current;
        if (node) {
          node.style.transform = `translate3d(${x - 2}px,${y - 2}px,0)`;
          const hover = Boolean(lastPoint.current?.hover);
          if (node.hasAttribute('data-hover') !== hover) node.toggleAttribute('data-hover', hover);
          if (!node.hasAttribute('data-active')) node.setAttribute('data-active', '');
          if (!node.hasAttribute('data-moving')) node.setAttribute('data-moving', '');
          if (!document.documentElement.hasAttribute('data-plane-cursor')) document.documentElement.setAttribute('data-plane-cursor', '');
        }
        frame = 0;
      });
      timer = setTimeout(() => cursor.current?.removeAttribute('data-moving'), 220);
    }
    function down(event: PointerEvent) {
      if (document.fullscreenElement || !enabled.matches || event.pointerType !== 'mouse' || event.button !== 0 || (event.target as Element).closest('video,.story-film-frame,:disabled,[aria-disabled=true]')) return;
      cursor.current?.setAttribute('data-pressed', '');
      const node = bubble.current;
      if (!node || reducedMotion.matches) return;
      node.style.left = `${event.clientX}px`; node.style.top = `${event.clientY}px`;
      pop?.cancel();
      pop = node.animate([
        { opacity: .85, transform: 'translate(-50%,-50%) scale(.22)' },
        { opacity: .7, transform: 'translate(-50%,-50%) scale(.95)', offset: .45 },
        { opacity: 0, transform: 'translate(-50%,-50%) scale(1.45)' },
      ], { duration: 620, easing: 'cubic-bezier(.16,.65,.3,1)' });
    }
    function up() { cursor.current?.removeAttribute('data-pressed'); }
    document.addEventListener('pointerover', enterMedia, { passive: true });
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerdown', down, { passive: true });
    document.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('close', hide, true);
    document.addEventListener('fullscreenchange', hide);
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    enabled.addEventListener('change', hide);
    return () => {
      hide();
      document.removeEventListener('pointerover', enterMedia);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('close', hide, true);
      document.removeEventListener('fullscreenchange', hide);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      enabled.removeEventListener('change', hide);
    };
  }, []);
  useEffect(() => {
    const point = lastPoint.current;
    const node = cursor.current;
    if (document.fullscreenElement || !node || !point) return;
    node.style.transform = `translate3d(${point.x - 2}px,${point.y - 2}px,0)`;
    node.toggleAttribute('data-hover', point.hover);
    node.setAttribute('data-active', '');
    document.documentElement.setAttribute('data-plane-cursor', '');
  }, [host]);
  return host ? createPortal(<><div className="paper-plane-pointer" ref={cursor} aria-hidden="true"><svg width="28" height="28" viewBox="0 0 42 42" fill="none"><g className="pointer-craft" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path className="pointer-body" d="M3 3 37 14 22 22 14 37 3 3Z" fill="white" /><path d="M3 3 22 22M22 22 23 31 14 37" stroke="#242923" strokeOpacity=".55" /></g><path className="pointer-wake" d="M27 30 34 37M33 25 42 34" stroke="white" strokeWidth="1.5" strokeLinecap="round" /></svg></div><div className="cursor-bubble-pop" ref={bubble} aria-hidden="true" /></>, host) : null;
}
