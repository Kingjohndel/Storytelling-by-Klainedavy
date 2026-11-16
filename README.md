# Storytelling By KlaineDavy

A living journal, told in photographs. A responsive photography website built with React, TypeScript, and Vinext, prepared for deployment through Sites on Cloudflare Workers.

## Preview status

This is a complete working **design preview**. Facebook did not expose verifiable portfolio content during research. All current photographs are licensed Unsplash previews, and the three illustrative studies combine separate sources. They are not completed client projects or photography by Storytelling By KlaineDavy. No location, team size, credentials, services, testimonials, or delivery promises have been invented.

The website supports a local preview and has an owner-private Sites hosting record. See DELIVERY.md alongside the download for the current hosting status. The site has `noindex` metadata and a disallowing robots file. Inquiry delivery uses FormSubmit and requires email activation before messages can arrive; the official Facebook page is the alternative contact route.

## Run locally

Use Node.js 22.13 or later (Node 24 recommended).

```sh
npm ci
npm run dev
```

Open the URL printed in the terminal (normally http://127.0.0.1:5173). To create a production build, run `npm run build`. For a built Worker preview use `npm start`.

Checks:

```sh
npm run typecheck
npm test
```

The tests mock the email provider in memory. They never send real email.

## Add or edit a story

All story data lives in **frontend/lib/content.ts**. Duplicate an entry in `stories` and edit its fields. The TypeScript `Story` type documents the supported structure.

1. Set a unique, lowercase, hyphenated `slug`, title, confirmed category, and short introduction.
2. Set `status: 'draft'` while preparing. Drafts stay out of the collection, sitemap, and public story routes. Use `published` when ready.
3. Set `sample: false` only for an authorized real project, and `featured: true` for stories shown on Home.
4. Choose `cover.file` and optional `cover.position` (CSS object-position such as `50% 40%`). `mobileCrop` can set a cover crop for the story opening. Check the crop on phones.
5. Rearrange the `photographs` array to change image order. Each photo supports `file`, meaningful `alt`, optional `caption`, `position`, and a `layout` of `wide`, `portrait`, or `detail`. Two adjacent portraits make a pair; wide images span the page; details are smaller and centered.
6. Optional chapters use `before`, the zero-based index of the next photo. Add `title` and optional `text`. Update chapter indexes if you reorder photos.
7. Add `location` and an ISO date (`YYYY-MM-DD`) only when accurate and appropriate to publish. Omit missing information.
8. Add optional `closing`, `credits`, and a `quotation` with `text` and `attribution` only when supplied and approved.
9. Update `seo.title` and `seo.description`. Routes, category buttons, search, next-story links, and sitemap derive from published entries automatically.

Example photo:

```ts
{ file: 'my-story-01', alt: 'Describe what is actually visible.', layout: 'wide', caption: 'Optional supplied caption.' }
```

## Add photographs

Put authorized WebP images in **frontend/public/images/**. Each photograph uses two matching names: `my-story-01.webp` (normally 1200–1920 pixels wide) and `my-story-01-640.webp` (640 pixels wide). Use a high-quality original and avoid upscaling. Strip unnecessary location/EXIF information when exporting.

Add or update the matching entry in **frontend/ASSET-SOURCES.json** with `name`, real `width` and `height`, truthful `alt`, source, photographer, and usage permission. The `Photo` component reads this manifest to reserve correct dimensions and build responsive source sets. For your own photographs, use your supplied attribution/permission and set `previewOnly: false`; do not keep the Unsplash license on replacement images. The credits page currently maps this manifest, so keep its source links useful and accurate.

Use only images you own or have permission to publish, including client consent where needed. The stock asset manifest includes original source and license links. Self-hosted font files and SIL OFL licenses are in **frontend/public/fonts/**.

Global imagery is chosen in **frontend/app/page.tsx** (hero, introduction, detail interlude) and **frontend/components/Photography.tsx** (closing invitation). Change the `file` and `alt` fields there, or replace the corresponding files and manifest entries. Do not replace only a large file while leaving the old stock mobile variant.

## Business details and brand copy

Start with `business` in **frontend/lib/content.ts**: photographer name(s), biography, photography journey, location, email, phone, service areas, portrait path, domain, and preview flag. Filling `business.portrait` (for example `/images/your-portrait.webp`) replaces the Home/About portrait placeholder. Update its dimensions in Home/About if the supplied portrait has a different ratio.

Home's draft first-person introduction is editable brand copy, not a verified quotation. Confirm it or rewrite it in **frontend/app/page.tsx**. About approach and session expectations are centralized as `business.approach` and `business.expectations` in **frontend/lib/content.ts**; the About layout is in **frontend/app/about/page.tsx**. Proposed process and questions are in **frontend/app/experience/page.tsx**. Replace the explicit behind-the-scenes placeholders there with authentic photographs.

The location, contact, and service-area fields are deliberately not displayed automatically: once supplied, add the chosen public details to the inquiry/sidebar, footer, and verified structured data as appropriate. Do not publish private contact information by default.

## Connect inquiries

Read INQUIRY-SETUP.md. FormSubmit delivers to kingjohndel@gmail.com. Submit a test inquiry, confirm any activation email, then verify a second inquiry arrives. No Gmail OAuth credentials are needed.

The form provides labeled fields, field validation, submitting/success/error states, and a clear unavailable state. While email is unavailable, visitors can copy their validated inquiry and open the official Facebook page to paste and send it themselves; a manual-copy field appears if clipboard access is unavailable. This does not submit a message or report email success. The API validates independently, bounds body size, checks Origin, uses a honeypot/minimum fill time, and rate-limits configured attempts within a Worker isolate. It reports success only after a provider response accepts the email. Real inbox delivery still needs a live end-to-end test after email activation.

## Before a public launch

- Supply authorized portfolio photos, truthful story details, approved category names, and any captions or quotations.
- Supply the name(s)/voice behind the brand, authentic portrait and behind-the-scenes photographs, and biography.
- Confirm location, service areas, services, availability, pricing approach, process, inclusions, and delivery practices.
- Supply public email/phone if you want them shown. Activate FormSubmit and verify a real inquiry arrives and Reply reaches the visitor.
- Confirm privacy wording, retention/deletion practices, and a contact address in **frontend/app/privacy/page.tsx**.
- Replace every preview image/text, update image credits, and set real projects' `sample` flags to false.
- Set `business.previewMode` to false only when the sample content is replaced. This removes the global preview notices and enables indexable metadata/robots. Review any remaining sample descriptions in the collection/About/Experience pages.
- Update `business.url` if using a custom domain; canonical, sitemap, social URLs and structured data use it. Update page descriptions/social image as needed.
- Review at 320, 390, 768, 1024 and 1440 pixel widths, keyboard navigation, photo viewer, and form states before changing the Sites audience from private.

## Main source files

- `frontend/app/`: real pages, story template, sitemap, robots, metadata, API, styles.
- `frontend/components/`: responsive header/footer, photo/card rendering, collection filters/search, lightbox, inquiry form.
- `frontend/lib/content.ts`: business placeholders and story content.
- `frontend/lib/inquiry.ts`: shared validation and spam checks.
- `frontend/public/`: local optimized photographs, fonts and favicon.
- `.openai/hosting.json`: existing Site identity; preserve its project ID.
- `scripts/inquiry.test.mjs`: ten meaningful validation, abuse, and delivery-state tests.

## Design research

The supplied Treehouse Story [home](https://treehousestory.com/), [stories](https://treehousestory.com/stories/), and [storytellers](https://treehousestory.com/storytellers) pages informed the emphasis on story browsing and human connection. The layouts, wordmark, typography, copy, and photographic presentation here are original. No reference-site imagery or branding was used.

Official photography link: https://www.facebook.com/StorytellingByKlaineDav



## Folder organization

- `frontend/`: pages, components, styles, display content, images, fonts and frontend configuration.
- `backend/`: inquiry request handler, database schema and migration configuration.
- `scripts/` and `build/`: shared development, build and verification tools.

Install dependencies and run all npm commands from this repository root. The app remains one Vinext/Cloudflare deployment; the frontend API route delegates to `backend/inquiry.ts`.

## Deploy on Vercel

Import this GitHub repository with Root Directory set to the repository root (`./`), not `frontend`. The checked-in `vercel.json` selects Next.js, runs `npm ci` then `npm run build:vercel`, and uses `frontend/.next`. Node.js is pinned to 24.x.

If the project has old dashboard overrides, reset them or match those values, then redeploy the latest main commit. Do not set the output to `dist`: that is the separate Cloudflare/Vinext build. This configuration keeps the backend inquiry route in the same Vercel deployment. FormSubmit activation and inbox verification remain required.
