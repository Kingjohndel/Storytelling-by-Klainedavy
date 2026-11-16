import Link from 'next/link';
import BackgroundFilm from './BackgroundFilm';
export { default as BackgroundFilm } from './BackgroundFilm';
import InvitationButton from './InvitationButton';
import { imagePath, type Photograph, type Story } from '../lib/content';
import assets from '../ASSET-SOURCES.json';
export function Photo({ photo, priority = false, className = '' }: { photo: Photograph; priority?: boolean; className?: string }) {
  const asset = assets.assets.find(a=>a.name===photo.file); const width = asset?.width || 1600; const height = asset?.height || 1067;
  return <img decoding="async" className={className} src={imagePath(photo.file)} srcSet={photo.file.endsWith('.svg') ? undefined : `${imagePath(photo.file, 'small')} 640w, ${imagePath(photo.file)} ${width}w`} sizes="(max-width: 700px) 100vw, (max-width: 1200px) 80vw, 1600px" alt={photo.alt} width={width} height={height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} style={{ objectPosition: photo.position }} />;
}
export function StoryCard({ story, index = 0 }: { story: Story; index?: number }) { return <Link href={`/stories/${story.slug}`} className={`story-card story-card-${index} reveal`}><div className="story-card-image"><Photo photo={story.cover} />{story.sample && <span className="photo-badge">Preview study</span>}<span className="card-arrow" aria-hidden="true">↗</span></div><div className="story-card-meta"><span>{story.category}</span><span>№ 0{index + 1}</span></div><div className="story-card-heading"><h3>{story.title}</h3>{story.date ? <time dateTime={story.date}>{new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(story.date))}</time> : story.sample ? <span>Preview study</span> : null}</div><p>{story.introduction.split('. ')[0]}.</p><span className="text-link">View the Story <span aria-hidden="true">↗</span></span></Link>; }
export function Invitation({ id }: { id?: string }) { return <section id={id} className="invitation"><BackgroundFilm clip="invitation-forest" className="invitation-film" /><div className="invitation-shade" /><div className="invitation-copy"><span className="eyebrow">The next chapter is yours</span><h2>Your story deserves<br />to be <em>remembered.</em></h2><InvitationButton /></div></section>; }











