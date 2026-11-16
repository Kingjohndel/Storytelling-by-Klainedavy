'use client';
import { useEffect, useRef, useState } from 'react';

function PlaneProfile() {
  return <g className="plane-craft" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"><path d="M-13-9 15 0-5 1Z" fill="var(--ivory)"/><path d="M-5 1 15 0-13 10-9 3Z" fill="var(--ivory)"/><path d="m-5 1-1 6-3-4Z" fill="currentColor" fillOpacity=".16"/><path d="M-5 1 15 0" fill="none"/></g>;
}
export default function InvitationButton() {
  const [flying, setFlying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    // Browser Back can restore the page with its animation state still active.
    function resetFlight() {
      if (timer.current) clearTimeout(timer.current);
      timer.current = null;
      setFlying(false);
    }
    window.addEventListener('pageshow', resetFlight);
    return () => {
      window.removeEventListener('pageshow', resetFlight);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  return <a href="/inquire" className={`button button-light story-invitation-button${flying ? ' is-flying' : ''}`} aria-busy={flying || undefined} onClick={event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    event.preventDefault();
    if (flying) return;
    setFlying(true);
    timer.current = setTimeout(() => { window.location.assign('/inquire'); }, 2000);
  }}><span className="invitation-label">Let’s Create Your Story</span>{flying && <span className="creating-label" role="status">Creating Your Story</span>}<span className="flight-plane" aria-hidden="true"><svg viewBox="0 0 28 28" fill="none"><g transform="translate(14 14)"><PlaneProfile /></g></svg></span>{flying && <svg className="flight-scene" viewBox="0 0 260 64" preserveAspectRatio="none" aria-hidden="true"><g><animateMotion dur="1.45s" path="M220 32 C196 6 90 1 30 18 C11 25 10 32 30 32 C80 32 163 32 220 32 C246 32 265 29 286 23" rotate="auto" calcMode="paced" fill="freeze" /><path d="M-18 1h-13M-20 4h-7" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".22"/><PlaneProfile /></g></svg>}</a>;
}


