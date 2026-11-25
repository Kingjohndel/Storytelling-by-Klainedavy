'use client';

import { useState } from 'react';

export default function StoryFilm({ title, file }: { title: string; file: string }) {
  const [failed, setFailed] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const url = `/media/story-films/${file}`;

  return (
    <section className="story-film" aria-labelledby="story-film-title">
      <h2 id="story-film-title">The <em>film.</em></h2>
      <div className="story-film-frame">
        <video
          aria-label={`${title} story film`}
          controls
          playsInline
          preload="none"
          width={1920}
          height={1080}
          poster={`${url}.webp`}
          src={`${url}.mp4`}
          onWaiting={() => setWaiting(true)}
          onPlaying={() => setWaiting(false)}
          onPause={() => setWaiting(false)}
          onError={() => { setFailed(true); setWaiting(false); }}
        >
          <a href={`${url}.mp4`}>Open the story film</a>
        </video>
        {waiting && <span className="story-film-loading" role="status">Loading film…</span>}
      </div>
      {failed && <p className="story-film-error" role="status">The film couldn’t play here. <a href={`${url}.mp4`}>Open the MP4 directly</a>.</p>}
    </section>
  );
}
