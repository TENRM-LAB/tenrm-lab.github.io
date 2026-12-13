# ADAPT-Nan and Game library

Both sections live in this React project and deploy with the lab website to GitHub Pages.

- `/adapt`: overview, about, research, curriculum, resources, people and contact.
- `/games`: searchable catalogue with topic and guide filters; each game has a detail page.

## Content sources

ADAPT text, partner names, 27 bilingual team entries, logo, partner artwork and curriculum diagram are based on the user-provided `ADAPT-Nan Website Architecture.docx`. Research details preserve the English source, with Thai summaries. The contact directory keeps the supplied names, including differences between the Thai and English versions that require editorial confirmation.

The **Games** tab shows the lab's game library, which lives in its own repository, https://github.com/gamerepocu/gamerepocu, published at https://gamerepocu.github.io/gamerepocu/. The tab embeds that site, so games, guides and downloads are edited there, not in this repository.

## Updating content

- `src/features/adapt/content.json`: research and bilingual team data.
- `src/features/adapt/Adapt.tsx`: project copy, curriculum and resource availability.
- `public/adapt/`: supplied branding and curriculum diagram.
- `src/data/games.json`: the game library address, game numbers and titles (used for `/games/01`-style links, page titles and the home-page count), and old `/games/<name>` addresses mapped to game numbers. Add a line here when a game is added to the game library.
- `scripts/static-routes.mjs`: creates HTML entry files for ADAPT and game URLs. Update the route map when adding new ADAPT pages. Game entries are generated from `src/data/games.json`.

## Still needed from the project

- Official ADAPT contact email, paper-library link and YouTube channel.
- Approved full curriculum documents, teaching videos and enrolment information.
- Field photographs and actual game cover images if desired.
- Editorial confirmation of names and curriculum details before promotion as an official project resource.

Missing resources are labelled as unavailable rather than linked to unrelated content. The older lab team and publications pages retain their existing sample content and are not used as ADAPT's directory or paper library.

## Checks

Run `npm run build` and `npm run lint`. Check every ADAPT page, the game catalogue, both guides, search and category filters, and English and Thai navigation at desktop and mobile widths. A plain `npm run build` (base `/`) matches production at https://tenrm-lab.github.io/.
