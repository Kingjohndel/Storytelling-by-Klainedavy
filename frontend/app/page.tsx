import IntroDeck from '../components/IntroDeck';
import type { Metadata } from 'next';
import { Photo, Invitation, BackgroundFilm } from '../components/Photography';
import { business, journalFeature } from '../lib/content';
import BehindLens from '../components/BehindLens';
export const metadata: Metadata = { title: 'Wedding stories, held in photographs', description: 'A wedding photography journal by Storytelling By KlaineDavy. Explore a thoughtful approach to the people, promises and little moments of a wedding day.' };
export default function Home() { return <main id="main" className="wedding-home">
  <section className="hero wedding-hero"><BackgroundFilm clip="opening-romance" className="hero-photo" /><div className="hero-shade" />
    <div className="hero-copy"><span className="eyebrow">Wedding stories · Storytelling By KlaineDavy</span><h1>A day of love.<br />A lifetime of <em>feeling.</em></h1><p>For the vows, the happy tears, and the hands you hold.<br className="desktop-only" /> Wedding photographs that bring you back to it all.</p><div className="hero-actions"><a className="hero-secondary" href="#create-your-story">LET'S SKIP TO THE GOOD PART <span aria-hidden="true">↓</span></a></div></div>
    <div className="hero-side-note"><span>YOUR PEOPLE. YOUR PROMISES. YOUR STORY.</span></div><div className="hero-bottom"><a href="#introduction">The beginning of your next chapter <span aria-hidden="true">↓</span></a><span className="wedding-hero-note">A wedding journal, one feeling at a time.</span></div>
  </section>
  <section className="intro intro-deck section-pad" id="introduction"><div className="intro-copy intro-deck-panel"><h2>For the promises.<br />And everything<br /><em>in between.</em></h2><div className="intro-note"><span className="little-star" aria-hidden="true">✳</span><p>The breath before you walk down the aisle. A familiar hand reaching for yours. The laughter that makes the room feel like home.<br /><br />Those little moments belong in the story, too.</p></div><a className="text-link" href="/stories">Discover the Stories <span aria-hidden="true">↗</span></a></div><IntroDeck /></section>
  <section className="wedding-note section-pad"><span className="eyebrow">A little room to be yourselves</span><p>Be present with your people.<br />Let the photographs hold <em>the feeling.</em></p><span className="wedding-rule" aria-hidden="true" /></section>
  <section className="journal-feature" id="journal-highlights" data-header-media aria-labelledby="journal-feature-title">
    {journalFeature.videoSrc ? <BackgroundFilm className="journal-feature-media" src={journalFeature.videoSrc} poster="/media/journal-romance.jpg" /> : <Photo photo={journalFeature.image} className="journal-feature-media" />}
    <div className="journal-feature-shade" />
    <div className="journal-feature-copy"><span className="eyebrow">Private preview / Wedding highlights</span><h2 id="journal-feature-title">Love, in the<br /><em>little things.</em></h2><p>Wander through the light, the closeness,<br className="desktop-only" /> and the details worth remembering.</p><a className="button button-light" href="/stories">Explore all stories <span aria-hidden="true">↗</span></a></div>
  </section>
  <section className="interlude"><div className="interlude-heading"><h2>A whole day.<br /><em>A thousand details.</em></h2><p>A wedding story is more than the ceremony.<br />There is beauty in every pause, gesture, and place.</p></div><div className="interlude-strip"><figure><Photo photo={{file:'film-prep',alt:'A groom getting ready beside a window'}}/><figcaption>01 — The closeness</figcaption></figure><figure><Photo photo={{file:'detail',alt:'A groom adjusting his bow tie'}}/><figcaption>02 — The thoughtful details</figcaption></figure><figure><Photo photo={{file:'film-toast',alt:'Wedding guests sharing a toast'}}/><figcaption>03 — A moment together</figcaption></figure><figure><Photo photo={{file:'film-cliffs',alt:'A green coastal ridge overlooking the sea'}}/><figcaption>04 — A place in your story</figcaption></figure></div>{business.previewMode && <p className="interlude-footnote">Illustrative visual studies · your wedding photographs will make these pages yours</p>}</section>
  <BehindLens />
  <Invitation id="create-your-story" />
</main>; }







