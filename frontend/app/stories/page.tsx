import type { Metadata } from 'next';
import StoryCollection from '../../components/StoryCollection';
import BackgroundFilm from '../../components/BackgroundFilm';
import { Invitation } from '../../components/Photography';

export const metadata: Metadata = {
  title: 'The Stories',
  description: 'An editorial collection of photographic studies in light, portraits and meaningful details.',
  alternates: { canonical: '/stories' },
};

export default function Stories() {
  return <main id="main" className="stories-page">
    <section className="about-film stories-film" data-header-media aria-labelledby="stories-title">
      <BackgroundFilm className="about-film-photo" src="/media/hero-films/photographic-journal.mp4" mobileSrc="/media/hero-films/photographic-journal-mobile.mp4" poster="/media/hero-films/photographic-journal.webp" />
      <div className="about-film-copy">
        <span className="eyebrow">The photographic journal</span>
        <h1 id="stories-title">A moment.<br /><em>A feeling. A story.</em></h1>
        <p>The fleeting details and familiar faces that make a day worth remembering.</p>
        <a className="cta-roomy text-link" href="#story-collection">Explore the collection</a>
      </div>
    </section>
    <StoryCollection />
    <Invitation />
  </main>;
}

