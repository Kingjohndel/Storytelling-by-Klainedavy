"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { imagePath, type Story } from "../lib/content";
import { Photo } from "./Photography";
import assets from "../ASSET-SOURCES.json";

const aspectRatios = new Map(assets.assets.map(({ name, width, height }) => [name, width / height]));

function galleryRows(photos: Story["photographs"], start: number, end: number, ratios: number[]) {
  const indices = Array.from({ length: end - start }, (_, index) => start + index);
  const portraits = indices.filter(index => ratios[index] < 1);
  const rows: number[][] = [];
  const used = new Set<number>();
  function addRow(indices: number[]) {
    indices.sort((first, second) => first - second);
    indices.forEach(index => used.add(index));
    rows.push(indices);
  }
  for (let index = 0; index + 1 < portraits.length; index += 2) {
    addRow(portraits.slice(index, index + 2));
  }
  if (portraits.length % 2) {
    const portrait = portraits[portraits.length - 1];
    const candidates = indices.filter(index =>
      !used.has(index) && index !== portrait && photos[index].layout !== "detail"
    );
    const companion = candidates.reduce<number | undefined>((closest, index) =>
      closest === undefined || Math.abs(index - portrait) < Math.abs(closest - portrait) ? index : closest,
    undefined);
    addRow(companion !== undefined ? [portrait, companion] : [portrait]);
  }
  for (const index of indices) {
    if (used.has(index)) continue;
    const next = index + 1;
    const canPair = next < end && !used.has(next) &&
      photos[index].layout === "paired" && photos[next].layout === "paired";
    addRow(canPair ? [index, next] : [index]);
  }
  return rows.sort((first, second) => first[0] - second[0]);
}

export default function StoryGallery({ story }: { story: Story }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const pointerStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const titleId = `${story.slug}-lightbox-title`;
  const captionId = `${story.slug}-lightbox-caption`;
  const isOpen = activeIndex !== null;
  const count = story.photographs.length;
  const ratios = story.photographs.map(photo =>
    aspectRatios.get(photo.file) || (photo.layout === "portrait" ? 2 / 3 : 3 / 2)
  );
  const chapterStarts = [...new Set([0, ...(
    story.chapters?.map(chapter => chapter.before).filter(index => index >= 0 && index < count) ?? []
  )])].sort((first, second) => first - second);
  const sections = chapterStarts.map((start, index) => ({
    start,
    rows: galleryRows(story.photographs, start, chapterStarts[index + 1] ?? count, ratios),
  }));
  const viewingOrder = sections.flatMap(section => section.rows.flat());
  const viewingPositions = new Map(viewingOrder.map((index, position) => [index, position]));
  const photograph = activeIndex === null ? null : story.photographs[viewingOrder[activeIndex]];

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
        {sections.map(({ start, rows }) => (
          <Fragment key={start}>
            {story.chapters?.filter(chapter => chapter.before === start).map((chapter, index) => (
              <section className="chapter" key={index}>
                <h2>{chapter.title}</h2>
                {chapter.text && <p>{chapter.text}</p>}
              </section>
            ))}
            {rows.map(row => (
              <div
                className="gallery-row"
                key={row[0]}
                style={row.length === 2 ? {
                  "--gallery-columns": row.map(index => `minmax(0, ${ratios[index]}fr)`).join(" "),
                } as CSSProperties : undefined}
              >
                {row.map(index => {
                  const photo = story.photographs[index];
                  const position = viewingPositions.get(index) ?? index;
                  return (
                    <figure className={`gallery-figure reveal layout-${photo.layout || "wide"}`} key={index}>
                      <button
                        type="button"
                        className="gallery-trigger"
                        aria-label={`Open photograph ${position + 1} of ${count}: ${photo.alt}`}
                        aria-haspopup="dialog"
                        onClick={event => {
                          triggerRef.current = event.currentTarget;
                          setActiveIndex(position);
                        }}
                      >
                        <Photo photo={photo} />
                        <span className="gallery-zoom" aria-hidden="true">+</span>
                      </button>
                      {photo.caption && <figcaption>{photo.caption}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            ))}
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
