import { useSearchParams, Link } from 'react-router-dom';
import { useLang } from '../../lib/lang';
import SearchField from '../../components/SearchField';
import GameMeta from './GameMeta';
import { adaptSite } from '../../data/adapt';
import { games, gameCategories, categoryLabel, gameImage, gameThumb, documentUrl, appendixDocument, type Game, type GameCategory } from '../../data/games';

const norm = (s: string) => s.normalize('NFC').toLocaleLowerCase();
const searchText = new Map(games.map(g => [g.id, norm([
  g.title.en, g.title.th, g.intro.en, g.intro.th, g.keywords,
  ...g.tags.flatMap(t => [t.en, t.th]),
  categoryLabel(g.category).en, categoryLabel(g.category).th,
].join(' '))]));

const featured = { id: '09', image: '09-image157' };

function GameCard({ game }: { game: Game }) {
  const { lang } = useLang();
  return (
    <article className="game-card">
      <Link to={`/games/${game.id}`}>
        <div className={`game-card-media fit-${game.coverFit}`}>
          <img src={gameThumb(game.cover)} alt="" loading="lazy" width="640" height="427" />
          <span className="game-card-num">{game.id}</span>
        </div>
        <div className="game-card-body">
          <p className="game-card-cat">{categoryLabel(game.category)[lang]}</p>
          <h3>{game.title[lang]}</h3>
          <p className="game-card-intro">{game.intro[lang]}</p>
          <GameMeta game={game} />
        </div>
      </Link>
    </article>
  );
}

export default function GameLibrary() {
  const { lang, tr } = useLang();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = (gameCategories.some(c => c.id === params.get('topic')) ? params.get('topic') : 'all') as GameCategory | 'all';
  const sort = params.get('sort') === 'name' ? 'name' : 'number';

  const set = (key: string, value: string, fallback: string) => {
    const next = new URLSearchParams(params);
    if (value && value !== fallback) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const query = norm(q.trim());
  const matchesQuery = (g: Game) => !query || searchText.get(g.id)!.includes(query);
  const shown = games
    .filter(g => matchesQuery(g) && (category === 'all' || g.category === category))
    .sort((a, b) => (sort === 'name' ? a.title[lang].localeCompare(b.title[lang], lang) : a.id.localeCompare(b.id)));
  const countFor = (c: GameCategory | 'all') => games.filter(g => matchesQuery(g) && (c === 'all' || g.category === c)).length;
  const spotlight = games.find(g => g.id === featured.id)!;

  return (
    <div className="page games">
      <header className="games-hero">
        <div className="games-hero-text">
          <p className="eyebrow">{tr('Game library', 'คลังเกม')}</p>
          <h1>{tr('Learning', 'เล่น เรียนรู้')} <span className="serif-accent">{tr('through play', 'เติบโตไปด้วยกัน')}</span></h1>
          <p className="lead">{tr(
            'Research-based games that bring people together to understand nature, exchange ideas and shape a shared future — with guides for teachers, facilitators and communities.',
            'เกมจากงานวิจัยที่เชื่อมโยงผู้คนกับธรรมชาติ เครื่องมือสำหรับครู ผู้นำกิจกรรม และชุมชน เพื่อเปิดบทสนทนาและร่วมสร้างการเปลี่ยนแปลง',
          )}</p>
          <dl className="games-stats">
            <div><dt>{tr('Learning games', 'เกมเพื่อการเรียนรู้')}</dt><dd>{String(games.length).padStart(2, '0')}</dd></div>
            <div><dt>{tr('Environmental themes', 'ประเด็นสิ่งแวดล้อม')}</dt><dd>{String(gameCategories.length).padStart(2, '0')}</dd></div>
            <div><dt>{tr('Languages · Thai & English', 'ภาษา · ไทยและอังกฤษ')}</dt><dd>02</dd></div>
          </dl>
          <div className="games-hero-actions">
            <a className="btn btn-primary" href="#collection">{tr('Explore the games', 'สำรวจคลังเกม')} <span aria-hidden="true">↓</span></a>
            <a className="btn btn-ghost" href={adaptSite} target="_blank" rel="noreferrer">{tr('Visit ADAPT-Nan', 'ไปที่เว็บไซต์ ADAPT-Nan')} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Link className="games-hero-media" to={`/games/${spotlight.id}`}>
          <img src={gameImage(featured.image)} alt="" />
          <span className="games-hero-pill">{tr('In the spotlight', 'เกมแนะนำ')}</span>
          <span className="games-hero-caption"><small>{categoryLabel(spotlight.category)[lang]}</small>{spotlight.title[lang].replace(/\s*\(.*\)\s*$/, '')} →</span>
        </Link>
      </header>

      <section className="container games-collection section-end" id="collection">
        <div className="section-head">
          <div>
            <p className="eyebrow">{tr('The collection', 'คลังเกม')}</p>
            <h2>{tr('Find your next learning experience', 'ค้นพบเกมสำหรับการเรียนรู้')}</h2>
          </div>
          <p>{tr('A different way to explore nature, communities and the choices we make.', 'เลือกประเด็นที่สนใจ แล้วเริ่มต้นการเรียนรู้ร่วมกัน')}</p>
        </div>

        <div className="games-tools">
          <SearchField id="game-search" value={q} onChange={v => set('q', v, '')} label={tr('Search games', 'ค้นหาเกม')} placeholder={tr('Search games, topics or keywords…', 'ค้นหาชื่อเกม ประเด็น หรือคำสำคัญ…')} />
          <label className="games-sort">
            <span className="visually-hidden">{tr('Sort games', 'เรียงลำดับเกม')}</span>
            <select value={sort} onChange={e => set('sort', e.target.value, 'number')}>
              <option value="number">{tr('Game number', 'ลำดับเกม')}</option>
              <option value="name">{tr('Name A–Z', 'ชื่อเกม ก–ฮ / A–Z')}</option>
            </select>
          </label>
        </div>
        <div className="games-chips" role="group" aria-label={tr('Filter by theme', 'กรองตามประเด็น')}>
          <button type="button" className="chip" aria-pressed={category === 'all'} onClick={() => set('topic', 'all', 'all')}>{tr('All games', 'ทั้งหมด')} <span className="count">{countFor('all')}</span></button>
          {gameCategories.map(c => (
            <button key={c.id} type="button" className="chip" aria-pressed={category === c.id} onClick={() => set('topic', c.id, 'all')}>{c.label[lang]} <span className="count">{countFor(c.id)}</span></button>
          ))}
        </div>
        <div className="games-results">
          <p className="result-count" role="status">{tr(`Showing ${shown.length} of ${games.length} games`, `แสดง ${shown.length} จาก ${games.length} เกม`)}</p>
          {(q || category !== 'all') && <button type="button" className="games-clear" onClick={() => setParams({}, { replace: true, preventScrollReset: true })}>{tr('Clear filters', 'ล้างตัวกรอง')}</button>}
        </div>

        {shown.length ? (
          <div className="games-grid">{shown.map(g => <GameCard key={g.id} game={g} />)}</div>
        ) : (
          <div className="empty-note">
            <p><strong>{tr('No games found.', 'ไม่พบเกมที่ตรงกับการค้นหา')}</strong> {tr('Try another keyword or explore all games.', 'ลองใช้คำอื่น หรือเลือกดูเกมทั้งหมด')}</p>
          </div>
        )}
      </section>

      <section className="tinted games-about" id="about">
        <div className="container games-about-grid">
          <div>
            <p className="eyebrow">{tr('About the collection', 'เกี่ยวกับคลังเกม')}</p>
            <h2>{tr('From research.', 'ความรู้จากงานวิจัย')} <span className="serif-accent">{tr('For shared learning.', 'สู่การเรียนรู้ร่วมกัน')}</span></h2>
          </div>
          <div>
            <p>{tr(
              `${games.length} games from the lab's research, brought together for educators, facilitators and communities. Each explores natural resources, ecosystems and collective decisions, with materials, facilitation guidance and reflection prompts.`,
              `คลังนี้รวบรวมเกม ${games.length} เกมจากงานวิจัยของห้องปฏิบัติการ เพื่อสนับสนุนการเรียนรู้เรื่องทรัพยากรธรรมชาติ ระบบนิเวศ และการตัดสินใจร่วมกัน แต่ละเกมมีแนวทางการใช้งาน อุปกรณ์ และประเด็นสำหรับสรุปบทเรียน`,
            )}</p>
            <p className="games-about-note">{tr(
              'Thai content preserves the source text. English sections are edited summaries, not complete translations of every rule table. Images keep their original language.',
              'เนื้อหาภาษาไทยคงข้อความจากต้นฉบับ ภาษาอังกฤษเป็นบทสรุปเรียบเรียงตามหัวข้อ ภาพและข้อความบนอุปกรณ์คงภาษาของต้นฉบับ',
            )}</p>
            <a className="text-link" href={documentUrl(appendixDocument)}>{tr('Download the complete appendix (.docx, 497 MB)', 'ดาวน์โหลดภาคผนวกรวม (.docx, 497 MB)')} ↓</a>
          </div>
        </div>
      </section>
    </div>
  );
}
