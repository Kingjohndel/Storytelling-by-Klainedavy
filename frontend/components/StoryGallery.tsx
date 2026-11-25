"use client";

import { Fragment, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { imagePath, type Story } from "../lib/content";
import { Photo } from "./Photography";

export default function StoryGallery({ story }: { story: Story }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const titleId = `${story.slug}-lightbox-title`;
  const captionId = `${story.slug}-lightbox-caption`;
  const isOpen = activeIndex !== null;
  const photograph = activeIndex === null ? null : story.photographs[activeIndex];
  const count = story.photographs.length;

  // Pair adjacent photos in reading order. A chapter starts a fresh row.
  const chapterStarts = new Set(story.chapters?.map(chapter => chapter.before));
  const pairedPhotos = new Set<number>();
  for (let index = 0; index + 1 < count; index++) {
    const first = story.photographs[index].layout;
    const second = story.photographs[index + 1].layout;
    if ((first === "paired" || first === "portrait") &&
        (second === "paired" || second === "portrait") &&
        !chapterStarts.has(index + 1)) {
      pairedPhotos.add(index);
      pairedPhotos.add(++index);
    }
  }


  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  function close() {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
  }

  function afterClose() {
    setActiveIndex(null);
    pointerStart.current = null;
    const trigger = triggerRef.current;
    requestAnimationFrame(() => {
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    });
  }

  function navigate(direction: number) {
    if (!count) return;
    setActiveIndex(current => current === null ? null : (current + direction + count) % count);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Tab") {
      const controls = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("button:not(:disabled)"));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (first && last) {
        if (event.shiftKey && (document.activeElement === first || !event.currentTarget.contains(document.activeElement))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !event.currentTarget.contains(document.activeElement))) {
          event.preventDefault();
          first.focus();
        }
      }
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      navigate(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      navigate(1);
    }
    // Escape follows the native dialog cancel/close lifecycle.
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("button")) {
      pointerStart.current = null;
      return;
    }
    if (event.pointerType === "mouse") event.preventDefault();
    pointerStart.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current;
    pointerStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      event.preventDefault();
      navigate(dx < 0 ? 1 : -1);
    }
  }

  function onPointerCancel(event: PointerEvent<HTMLDivElement>) {
    pointerStart.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  }

  return (
    <>
      <div className="story-gallery" aria-label={`Photographs from ${story.title}`}>
        {story.photographs.map((photo, index) => (
          <Fragment key={`${photo.file}-${index}`}>
            {story.chapters?.filter(chapter => chapter.before === index).map((chapter, chapterIndex) => (
              <section className="chapter" key={`${index}-${chapterIndex}`}>
                <h2>{chapter.title}</h2>
                {chapter.text && <p>{chapter.text}</p>}
              </section>
            ))}
            <figure className={`gallery-figure reveal layout-${photo.layout || "wide"}`}
              data-paired={pairedPhotos.has(index) || undefined}>
              <button
                type="button"
                className="gallery-trigger"
                aria-label={`Open photograph ${index + 1} of ${count}: ${photo.alt}`}
                aria-haspopup="dialog"
                onClick={event => {
                  triggerRef.current = event.currentTarget;
                  setActiveIndex(index);
                }}
              >
                <Photo photo={photo} />
                <span className="gallery-zoom" aria-hidden="true">+</span>
              </button>
              {photo.caption && <figcaption>{photo.caption}</figcaption>}
            </figure>
          </Fragment>
        ))}
        {story.quotation && (
          <div className="chapter">
            <blockquote>
              <p>“{story.quotation.text}”</p>
              <cite>{story.quotation.attribution}</cite>
            </blockquote>
          </div>
        )}
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={photograph ? captionId : undefined}
        onClose={afterClose}
        onKeyDown={onKeyDown}
        onClick={event => { if (event.target === event.currentTarget) close(); }}
      >
        <div className="lightbox-inner">
          <div className="lightbox-top">
            <span id={titleId}>{story.title}</span>
            <span aria-live="polite" aria-atomic="true">
              {activeIndex !== null ? `Photograph ${activeIndex + 1} of ${count}` : ""}
            </span>
            <button ref={closeRef} type="button" className="lightbox-close" onClick={close} aria-label="Close photograph viewer">Close ×</button>
          </div>
          <div
            className="lightbox-stage"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onLostPointerCapture={() => { pointerStart.current = null; }}
            style={{ touchAction: "pan-y pinch-zoom" }}
          >
            <button type="button" onClick={() => navigate(-1)} aria-label="Previous photograph" disabled={count < 2}>←</button>
            {photograph && <img src={imagePath(photograph.file)} alt={photograph.alt} draggable={false} style={{ objectPosition: photograph.position }} />}
            <button type="button" onClick={() => navigate(1)} aria-label="Next photograph" disabled={count < 2}>→</button>
          </div>
          <p className="lightbox-caption" id={captionId}>{photograph?.caption || photograph?.alt || ""}</p>
        </div>
      </dialog>
    </>
  );
}
