import type { Metadata } from 'next';
import { business } from '../../lib/content';
import { Invitation, Photo, BackgroundFilm } from '../../components/Photography';

export const metadata: Metadata = {
  title: 'Behind the Lens',
  description: 'A thoughtful approach to photographic storytelling. Meet the voice behind Storytelling By KlaineDavy.',
  alternates: { canonical: '/about' },
};

const chapters = [
  { tone: 'mist', label: 'The introduction', rows: [
    { title: business.photographerName || 'Behind the photographs', text: business.biography || 'Storytelling By KlaineDavy is built around a simple idea: photographs mean more when they hold a little of the life around them.', image: { file: 'film-veil', alt: 'A bride with a long white train against modern architecture' } },
    { title: 'A first chapter', text: business.journey || 'Every wedding story starts with its own people, places, and plans. Start with the details that matter most to you.', image: { file: 'film-cliffs', alt: 'A green coastal ridge overlooking the sea' } },
  ] },
  { tone: 'sage', label: 'A way of seeing', rows: [
    { title: 'People first', text: business.approach, image: { file: 'film-architecture', alt: 'A groom in a garden beside sweeping modern architecture' } },
    { title: 'The quieter details', text: 'A gesture, a familiar expression, or the way the light falls can tell as much of the story as the big moments.', image: { file: 'film-prep', alt: 'A groom getting ready beside a window' } },
  ] },
  { tone: 'clay', label: 'The experience', rows: [
    { title: 'Come as you are', text: business.expectations, image: { file: 'film-ceremony', alt: 'A groom standing in a church aisle' } },
    { title: 'Room to be present', text: 'Leave space for a breath, an unplanned laugh, and the people you came to celebrate with.', image: { file: 'film-laughter', alt: 'A bride smiling as she wipes away a tear' } },
  ] },
  { tone: 'oat', label: 'The photographs', rows: [
    { title: 'The whole feeling', text: 'A wide view can bring back a place. A small detail can bring back the feeling of standing there.', image: { file: 'film-celebration', alt: 'Guests celebrating together at a wedding reception' } },
    { title: 'Your next chapter', text: 'Explore the journal, or start a conversation about the moments you want to remember.', image: { file: 'film-toast', alt: 'Wedding guests sharing a toast' } },
  ] },
];

export default function About() {
  return <main id="main">
    <section className="about-film" data-header-media aria-labelledby="about-title">
      <BackgroundFilm className="about-film-photo" src="/media/hero-films/behind-the-lens.mp4" mobileSrc="/media/hero-films/behind-the-lens-mobile.mp4" poster="/media/hero-films/behind-the-lens.webp" />
      <div className="about-film-copy">
        <span className="eyebrow">Behind the Lens</span>
        <h1 id="about-title">A way of seeing.<br /><em>A story to share.</em></h1>
        <p>The people, the atmosphere, and the small things that make a moment yours.</p>
      </div>
    </section>
    {chapters.map(({ tone, label, rows }, chapterIndex) => (
      <section key={tone} className={`about-chapter about-chapter-${tone}`} aria-label={label}>
        {rows.map(({ title, text, image }, rowIndex) => (
          <div key={title} className="about-chapter-row">
            <div className="about-chapter-copy">
              <span className="eyebrow">{label}</span>
              <h2><em>{title}</em></h2>
              <p>{text}</p>
              {chapterIndex === 3 && rowIndex === 1 && <div className="about-actions">
                <a href="/stories" className="text-link">Explore the stories</a>
                <a href="/inquire" className="button">Start a conversation</a>
              </div>}
            </div>
            <figure>
              {chapterIndex === 0 && rowIndex === 0 && business.portrait
                ? <img src={business.portrait} alt={business.photographerName || 'Portrait from behind the lens'} width={1200} height={1600} loading="lazy" />
                : <><Photo photo={image} />{business.previewMode && <figcaption>Illustrative photo study</figcaption>}</>}
            </figure>
          </div>
        ))}
      </section>
    ))}
    <Invitation />
  </main>;
}
