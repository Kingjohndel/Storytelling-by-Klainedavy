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
      <BackgroundFilm clip="cut-2" className="about-film-photo" />
      <div className="about-film-copy">
        <span className="eyebrow">The photographic journal</span>
        <h1 id="stories-title">A moment.<br /><em>A feeling. A story.</em></h1>
        <p>The fleeting details and familiar faces that make a day worth remembering.</p>
        <a className="text-link" href="#story-collection">Explore the collection <span aria-hidden="true">↓</span></a>
      </div>
    </section>
    <StoryCollection />
    <Invitation />
  </main>;
}

