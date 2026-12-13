# ADAPT-Nan and Game library

Both have their own websites, published from separate repositories. This site links to them rather than keeping its own copies.

| | Website | Shown here as |
| --- | --- | --- |
| ADAPT-Nan | https://adapt-nan.github.io/ | Links (open in a new tab) from Social Engagement, Academic, Collaborators and the footer |
| Game library | https://gamerepocu.github.io/gamerepocu/ (repository: https://github.com/gamerepocu/gamerepocu) | The **Games** tab, which embeds the site |

Edit ADAPT-Nan content, games, guides and downloads in those repositories, not in this one.

## Files in this repository

- `src/data/adapt.ts`: the ADAPT-Nan address and its page sections (`#about`, `#research`, `#learning`, `#resources`, `#team`). Old `/adapt/<page>` addresses on this site forward to the matching section (`src/pages/AdaptRedirect.tsx`).
- `src/data/games.json`: the game library address, game numbers and titles (used for `/games/01`-style links, page titles and the home-page count), and old `/games/<name>` addresses mapped to game numbers. Add a line here when a game is added to the game library.
- `scripts/static-routes.mjs`: creates HTML entry files so shared links, including the old `/adapt/...` ones, return a page on GitHub Pages. Game entries are generated from `src/data/games.json`.

## Checks

Run `npm run build`. Check that the ADAPT-Nan links open https://adapt-nan.github.io/ at the right section, that `/adapt/contacts` forwards there, and that the Games tab loads with `/games/01` opening a specific game, in English and Thai at desktop and mobile widths. A plain `npm run build` (base `/`) matches production at https://tenrm-lab.github.io/.
