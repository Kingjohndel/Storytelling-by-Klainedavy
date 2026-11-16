'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ClosingFit() {
  const pathname = usePathname();
  useEffect(() => {
    const invitation = document.querySelector<HTMLElement>('main .invitation');
    const header = document.querySelector<HTMLElement>('.site-header');
    const footer = document.querySelector<HTMLElement>('.footer');
    if (!invitation || !header || !footer) return;
    const measure = () => {
      invitation.style.setProperty('--closing-surround-height',
        header.getBoundingClientRect().height + footer.getBoundingClientRect().height + 'px');
    };
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(footer);
    measure();
    return () => {
      observer.disconnect();
      invitation.style.removeProperty('--closing-surround-height');
    };
  }, [pathname]);
  return null;
}
