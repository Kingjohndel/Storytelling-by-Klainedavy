'use client';
import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { business } from '../lib/content';
export function Wordmark({ placement = 'header' }: { placement?: 'header' | 'footer' }) {
  const id = useId().replace(/:/g, '');
  return <span className="brand-logo supplied-wordmark" data-placement={placement} aria-hidden="true">
    <svg viewBox="400 765 910 185" width="910" height="185" focusable="false">
      <defs>
        <filter id={`${id}-ink`} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="-.299 -.587 -.114 0 1  -.299 -.587 -.114 0 1  -.299 -.587 -.114 0 1  0 0 0 1 0" />
          <feComponentTransfer><feFuncR type="gamma" exponent=".8" /><feFuncG type="gamma" exponent=".8" /><feFuncB type="gamma" exponent=".8" /></feComponentTransfer>
        </filter>
        <mask id={`${id}-logo`} maskUnits="userSpaceOnUse" x="400" y="765" width="910" height="185" style={{ maskType: 'luminance' }}>
          <image href="/images/storytelling-logo.png" width="1688" height="1688" filter={`url(#${id}-ink)`} />
        </mask>
      </defs>
      <rect x="400" y="765" width="910" height="185" fill="currentColor" mask={`url(#${id}-logo)`} />
    </svg>
  </span>;
}
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [overMedia, setOverMedia] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null); const menu = useRef<HTMLElement>(null);
  const focusAfterClose = useRef<HTMLElement | null>(null);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    let frame = 0;
    let observer: IntersectionObserver | undefined;
    let previousSize = '';
    const surfaces = Array.from(document.querySelectorAll<HTMLElement>('.hero, .invitation, .story-cover, .next-story, [data-header-media]'));
    function observeSurfaces() {
      frame = 0;
      const bounds = header.current?.getBoundingClientRect();
      if (!bounds) return;
      const width = document.documentElement.clientWidth;
      const height = document.documentElement.clientHeight;
      const middle = Math.min(height - 1, Math.max(0, bounds.top + bounds.height / 2));
      const size = `${width}:${height}:${middle}`;
      if (size === previousSize) return;
      previousSize = size;
      observer?.disconnect();
      const overlapping = new Set<Element>();
      setOverMedia(false);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) overlapping.add(entry.target);
          else overlapping.delete(entry.target);
        }
        setOverMedia(overlapping.size > 0);
      }, { rootMargin: `-${middle}px 0px -${height - middle - 1}px 0px` });
      for (const surface of surfaces) {
        const rect = surface.getBoundingClientRect();
        if (rect.width >= width * .9 && rect.left <= width * .05) observer.observe(surface);
      }
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(observeSurfaces); }
    observeSurfaces();
    window.addEventListener('resize', schedule);
    const resizeObserver = new ResizeObserver(schedule);
    if (header.current) resizeObserver.observe(header.current);
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [pathname]);
  useEffect(() => {
    const menuElement = menu.current;
    const headerElement = header.current;
    if (!open || !menuElement || !headerElement) return;
    const desktop = window.matchMedia('(min-width: 1025px)');

    const oldRootOverflow = document.documentElement.style.overflow;
    // Lock the root only: a body scroll container breaks sticky header positioning.
    document.documentElement.style.overflow = 'hidden';

    // Keep only the close control and navigation available while the menu covers the page.
    const background = Array.from(document.querySelectorAll<HTMLElement>('main, footer, .skip-link, .preview-bar, .site-header .brand, .desktop-nav'));
    const previousInert = background.map(element => ({ element, inert: element.inert }));
    background.forEach(element => { element.inert = true; });

    function focusableItems() {
      return [toggle.current, ...Array.from(menuElement!.querySelectorAll<HTMLAnchorElement>('a[href]'))]
        .filter((element): element is HTMLButtonElement | HTMLAnchorElement => Boolean(element && element.isConnected && element.getClientRects().length));
    }
    function updateViewport() {
      if (desktop.matches) {
        const currentLink = menuElement!.contains(document.activeElement)
          ? (document.activeElement as HTMLElement).closest('a')?.getAttribute('href')
          : null;
        focusAfterClose.current = Array.from(headerElement!.querySelectorAll<HTMLAnchorElement>('.desktop-nav a'))
          .find(link => link.getAttribute('href') === currentLink) || headerElement!.querySelector<HTMLAnchorElement>('.brand');
        setOpen(false);
        return;
      }
      menuElement!.style.top = `${headerElement!.getBoundingClientRect().bottom}px`;
    }
    updateViewport();
    if (!desktop.matches) menuElement.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });

    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        focusAfterClose.current = toggle.current;
        setOpen(false);
      }
      if (e.key === 'Tab') {
        const items = focusableItems();
        const index = items.findIndex(item => item === document.activeElement);
        if (e.shiftKey && index <= 0) { e.preventDefault(); items.at(-1)?.focus(); }
        else if (!e.shiftKey && (index === -1 || index === items.length - 1)) { e.preventDefault(); items[0]?.focus(); }
      }
    }
    function containFocus(e: FocusEvent) {
      if (e.target !== toggle.current && !menuElement!.contains(e.target as Node)) {
        menuElement!.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
      }
    }
    document.addEventListener('keydown', key);
    document.addEventListener('focusin', containFocus);
    window.addEventListener('resize', updateViewport);
    desktop.addEventListener('change', updateViewport);
    return () => {
      document.removeEventListener('keydown', key);
      document.removeEventListener('focusin', containFocus);
      window.removeEventListener('resize', updateViewport);
      desktop.removeEventListener('change', updateViewport);
      previousInert.forEach(({ element, inert }) => { element.inert = inert; });

      document.documentElement.style.overflow = oldRootOverflow;
      menuElement.style.removeProperty('top');
      const target = focusAfterClose.current;
      requestAnimationFrame(() => {
        if (target?.isConnected && target.getClientRects().length) target.focus({ preventScroll: true });
      });
    };
  }, [open]);
  return <><Link className="skip-link" href="#main">Skip to content</Link>
    <header ref={header} className={`site-header ${overMedia && !open ? 'over-media' : ''} ${open ? 'menu-is-open' : ''}`}>
      <nav aria-label="Stories and photographer" className="desktop-nav desktop-nav-left">
        <Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined}>Behind the Lens</Link>
        <Link href="/stories" aria-current={pathname?.startsWith('/stories') ? 'page' : undefined}>Stories</Link>
      </nav>
      <Link className="brand" href="/" aria-label={`${business.name} — home`}><Wordmark /></Link>
      <nav aria-label="Experience and contact" className="desktop-nav desktop-nav-right">
        <Link href="/experience" aria-current={pathname === '/experience' ? 'page' : undefined}>The Experience</Link>
        <Link href="/inquire" aria-current={pathname === '/inquire' ? 'page' : undefined}>Contact</Link>
      </nav>
      <button ref={toggle} type="button" className="menu-toggle" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => { focusAfterClose.current = toggle.current; setOpen(!open); }}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span></button>
    </header>
    <nav ref={menu} id="mobile-menu" className="mobile-menu" hidden={!open} aria-label="Mobile navigation" onClick={event => {
      if ((event.target as HTMLElement).closest('a') && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
        focusAfterClose.current = null;
        setOpen(false);
      }
    }}><span className="eyebrow">Turn the page</span><Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home <span aria-hidden="true">01</span></Link><Link href="/stories" aria-current={pathname?.startsWith('/stories') ? 'page' : undefined}>The Stories <span aria-hidden="true">02</span></Link><Link href="/about" aria-current={pathname === '/about' ? 'page' : undefined}>Behind the Lens <span aria-hidden="true">03</span></Link><Link href="/experience" aria-current={pathname === '/experience' ? 'page' : undefined}>The Experience <span aria-hidden="true">04</span></Link><Link href="/inquire" aria-current={pathname === '/inquire' ? 'page' : undefined}>Tell Me Your Story <span aria-hidden="true">↗</span></Link><p>A living journal, told in photographs.</p></nav>
  </>;
}
export function Footer() { return <footer className="footer"><div className="footer-top"><Link className="brand" href="/" aria-label={business.name}><Wordmark placement="footer" /></Link><p>A living journal,<br /><em>told in photographs.</em></p><div className="footer-links"><Link href="/stories">The Stories</Link><Link href="/about">Behind the Lens</Link><Link href="/experience">The Experience</Link><Link href="/inquire">Get in Touch ↗</Link></div><Link href={business.facebook} target="_blank" rel="noopener noreferrer" className="facebook-link">Find the photography<br />on Facebook ↗</Link></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name}</span><span>Made for the moments that matter.</span><Link href="/privacy">Privacy & image credits</Link></div></footer>; }
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
    const nodes = document.querySelectorAll('.reveal'); nodes.forEach(node => { node.classList.add('will-reveal'); observer.observe(node); });
    return () => { observer.disconnect(); nodes.forEach(node => node.classList.remove('will-reveal')); };
  }, [pathname]); return null;
}







