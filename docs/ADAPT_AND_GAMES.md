# ADAPT-Nan and Game library

## ADAPT-Nan

ADAPT-Nan has its own website, https://adapt-nan.github.io/, published from a separate repository. This site links to it (in a new tab) from Social Engagement, Academic, Collaborators and the footer. Edit ADAPT-Nan content in its own repository.

## Game library

The game library was migrated from https://github.com/gamerepocu/gamerepocu into this site and restyled to match it. It lives at `/games` (library: search, topic filters, sorting) and `/games/<number>` (guide: sections, Thai source text with tables, photos with an image viewer, documents, print).

- `src/data/games/index.json`: one entry per game, used for cards, search, filters, page titles and the home-page count.
- `src/data/games/content/<number>.json`: each game's full guide, loaded only when that game is opened. English sections are summaries; Thai sections are HTML kept from the source document.
- `src/data/games.ts`: types, topic labels, picture and document addresses, and old `/games/<name>` addresses.
- `public/games/images` (up to 1600 px) and `public/games/thumbs` (640 px): the migrated pictures, converted to WebP (117 MB → 24 MB). Pictures added later can be JPG or PNG; give their full file name, e.g. `15-cover.jpg`.
- `public/games/downloads/ecosy-rice-guide.pdf`: the one PDF, opened in the browser.
- Word documents (`01.docx`–`12.docx`, `toxic-game-guidelines.docx`, `ecosy-rice-paper.docx`, `nan-ricey-paper.docx`) are attached to the **game-documents** release of this repository: https://github.com/TENRM-LAB/tenrm-lab.github.io/releases/tag/game-documents. Two of them (07: 394 MB, 12: 497 MB) are far over GitHub's 100 MB file limit, so documents can't be stored in the site itself.

## Other files

- `src/data/adapt.ts`: the ADAPT-Nan address and its page sections (`#about`, `#research`, `#learning`, `#resources`, `#team`). Old `/adapt/<page>` addresses on this site forward to the matching section (`src/pages/AdaptRedirect.tsx`).
- `scripts/static-routes.mjs`: creates HTML entry files so shared links, including the old `/adapt/...` ones, return a page on GitHub Pages. Game entries are generated from `src/data/games/index.json`.

See `docs/EDITING_GUIDE.md`, section 4.7, for adding a game.

## Checks

Run `npm run build`. Check that the ADAPT-Nan links open https://adapt-nan.github.io/ at the right section and that `/adapt/contacts` forwards there. On the Games tab, check search, topic filters and sorting; open a Thai-source game (e.g. `/games/01`) and the English-source game (`/games/12`) in English and Thai; open the image viewer; and check desktop and mobile widths. A plain `npm run build` (base `/`) matches production at https://tenrm-lab.github.io/.
