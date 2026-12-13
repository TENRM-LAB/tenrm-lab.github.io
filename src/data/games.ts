import type { Bi } from '../lib/lang';
import { asset } from '../lib/lang';
import index from './games/index.json';

// Game library, migrated from github.com/gamerepocu/gamerepocu.
// - games/index.json: one entry per game (cards, search, filters).
// - games/content/<id>.json: the full guide for each game, loaded when opened.
// - public/games/images and public/games/thumbs: pictures, by name, as .webp.
// - Word documents are too large for the website and are attached to the
//   "game-documents" release of this repository instead.

export type GameCategory = 'biodiversity' | 'agriculture' | 'water' | 'forest' | 'urban';

export interface Game {
  id: string;
  title: Bi;
  category: GameCategory;
  cover: string;
  coverFit: 'cover' | 'contain';
  players: Bi;
  time: Bi;
  intro: Bi;
  tags: Bi[];
  keywords: string;
}

export type GuideSection = 'overview' | 'materials' | 'play' | 'learning' | 'debrief';

export interface GameContent {
  id: string;
  research: Bi;
  source: Bi;
  /** Language of the original document; English-source games have Thai summaries. */
  sourceLang: 'en' | 'th';
  en: { overview: string; materials: string[]; play: string[]; learning?: string; debrief?: string };
  /** Thai text of each section, as HTML kept from the source document. */
  th: Partial<Record<GuideSection, string>>;
  photos: string[];
  materialsImages: string[];
  document: string;
  extraFiles: { file: string; label: Bi }[];
}

export const games = index as Game[];

export const gameCategories: { id: GameCategory; label: Bi }[] = [
  { id: 'biodiversity', label: { en: 'Biodiversity', th: 'ความหลากหลายทางชีวภาพ' } },
  { id: 'agriculture', label: { en: 'Farming & climate', th: 'เกษตรและภูมิอากาศ' } },
  { id: 'water', label: { en: 'Water & wetlands', th: 'น้ำและพื้นที่ชุ่มน้ำ' } },
  { id: 'forest', label: { en: 'Forests & communities', th: 'ป่าและชุมชน' } },
  { id: 'urban', label: { en: 'Urban green spaces', th: 'พื้นที่สีเขียวในเมือง' } },
];
export const categoryLabel = (id: GameCategory) => gameCategories.find(c => c.id === id)!.label;

// Migrated pictures are named without an extension (.webp, with a thumbnail).
// Pictures added later can be named with their extension, e.g. "15-cover.jpg".
const hasExtension = (name: string) => /\.[a-z0-9]+$/i.test(name);
export const gameImage = (name: string) => asset(`games/images/${hasExtension(name) ? name : `${name}.webp`}`);
export const gameThumb = (name: string) => (hasExtension(name) ? gameImage(name) : asset(`games/thumbs/${name}.webp`));

const releaseBase = 'https://github.com/TENRM-LAB/tenrm-lab.github.io/releases/download/game-documents/';
/** PDFs are served by the website; Word documents come from the release. */
export const documentUrl = (file: string) =>
  file.endsWith('.pdf') ? asset(`games/downloads/${file}`) : releaseBase + encodeURIComponent(file);
/** The combined appendix of all game templates. */
export const appendixDocument = '12.docx';

/** Addresses of the earlier game page, by game number. */
export const oldGameAddresses: Record<string, string> = {
  'khao-chang-hai': '01',
  fertilizer: '02',
  'pak-phli': '03',
  herptiles: '04',
  'community-forest': '06',
  'lai-nan-biodiversity': '07',
  reforestation: '08',
  'green-space': '09',
  'green-roof': '10',
};

const contentFiles = import.meta.glob<GameContent>('./games/content/*.json', { import: 'default' });
export const loadGameContent = (id: string) => contentFiles[`./games/content/${id}.json`]?.();
