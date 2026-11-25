import WeddingFilms from '../components/WeddingFilms';
import IntroDeck from '../components/IntroDeck';
import type { Metadata } from 'next';
import { Invitation, BackgroundFilm } from '../components/Photography';
import BehindLens from '../components/BehindLens';
export const metadata: Metadata = { title: 'Wedding stories, held in photographs', description: 'A wedding photography journal by Storytelling By KlaineDavy. Explore a thoughtful approach to the people, promises and little moments of a wedding day.' };
export default function Home() { return <main id="main" className="wedding-home">
  <section className="hero wedding-hero"><BackgroundFilm className="hero-photo" src="/media/hero-films/wedding-stories.mp4" mobileSrc="/media/hero-films/wedding-stories-mobile.mp4" poster="/media/hero-films/wedding-stories.webp" /><div className="hero-shade" />
    <div className="hero-copy"><span className="eyebrow hero-kicker"><span>Wedding stories</span><span className="hero-kicker-divider" aria-hidden="true">·</span><span>Storytelling By KlaineDavy</span></span><h1>A day of love.<br />A lifetime of <em>feeling.</em></h1><p>For the vows, the happy tears, and the hands you hold.<br className="desktop-only" /> Wedding photographs that bring you back to it all.</p><div className="hero-actions"><a className="cta-roomy hero-secondary" href="#create-your-story">LET'S SKIP TO THE GOOD PART</a></div></div>
    <div className="hero-side-note"><span>YOUR PEOPLE. YOUR PROMISES. YOUR STORY.</span></div><div className="hero-bottom"><a href="#introduction">The beginning of your next chapter <span aria-hidden="true">↓</span></a><span className="wedding-hero-note">A wedding journal, one feeling at a time.</span></div>
  </section>
  <section className="intro intro-deck section-pad" id="introduction"><div className="intro-copy intro-deck-panel"><h2>For the promises.<br />And everything<br /><em>in between.</em></h2><div className="intro-note"><p>The breath before you walk down the aisle. A familiar hand reaching for yours. The laughter that makes the room feel like home.<br /><br />Those little moments belong in the story, too.</p></div><a className="cta-roomy text-link" href="/stories">Discover the Stories</a></div><IntroDeck /></section>
  <section className="wedding-note section-pad"><span className="eyebrow">A little room to be yourselves</span><p>Be present with your people.<br />Let the photographs hold <em>the feeling.</em></p><span className="wedding-rule" aria-hidden="true" /></section>
  <section className="journal-feature" id="journal-highlights" data-header-media aria-labelledby="journal-feature-title">
    <BackgroundFilm className="journal-feature-media" src="/media/hero-films/wedding-highlights.mp4" mobileSrc="/media/hero-films/wedding-highlights-mobile.mp4" poster="/media/hero-films/wedding-highlights.webp" />
    <div className="journal-feature-shade" />
    <div className="journal-feature-copy"><span className="eyebrow">Private preview / Wedding highlights</span><h2 id="journal-feature-title">Love, in the<br /><em>little things.</em></h2><p>Wander through the light, the closeness,<br className="desktop-only" /> and the details worth remembering.</p><a className="cta-roomy button button-light" href="/stories">Explore all stories</a></div>
  </section>
  <WeddingFilms />
  <BehindLens />
  <Invitation id="create-your-story" />
</main>; }







