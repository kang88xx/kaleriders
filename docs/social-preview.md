# English social preview

- Published asset: `public/assets/kale-riders-social-en-v3.png`
- Dimensions: 1200 × 630, opaque PNG, about 160 KB.
- Colors: blue `#013dd6`, green `#a3e816`, cream `#f4f3eb`, the brand colors the owner chose on
  2026-11-15 (see `brand.md`). The page ground became `#fcfbf9` on 2026-11-17; the image was not redrawn. The file name changed with the colors so messengers fetch it afresh.
- Source: `scripts/social-card.html`, drawn with the site's own files: the logo
  (`public/assets/kale-riders-logo-transparent.png`), the leaf (`public/assets/favicon-kale-rider.png`)
  and Pretendard Variable. `node scripts/render-social-card.mjs <path to playwright-core>` writes the PNG.
- Text on the image: the logo and the headline “Global projects. Local connections.” Nothing else.
  On 2026-11-13 the owner asked for less text on the thumbnail and chose this from two drafts
  (kept in `../../previews/share-card-20261113/`).
- Usage: Open Graph and Twitter large-image metadata on the homepage and `/sample`; independent of body language.
- Title: “KALE Riders | Your Local Partner in Korea” (unchanged).
- Description, shortened the same day: “KOL campaigns, community management, meetups, press and
  airdrops for global projects entering Korea.”

## Earlier versions

`public/assets/kale-riders-social-en-v2.png` (1200 × 630) is the same card in the earlier colors
(text `#254ad8`, leaf `#0029c3` and `#90c909`), published from 2026-11-13 to 2026-11-15. It stays so
link previews cached with that address keep loading.

`public/assets/kale-riders-social-en-v1.png` (1736 × 906) stays in the repository so link previews
that messengers cached with the old address keep loading. Its blue and green are the ones the owner
chose as the brand colors on 2026-11-15. It was generated with an image model from
the leaf symbol and carried the headline, a two-line description, the KALE acronym and the domain.
