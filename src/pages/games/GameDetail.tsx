import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLang, type Lang } from '../../lib/lang';
import GameMeta from './GameMeta';
import { adaptSite } from '../../data/adapt';
import { countDownload } from '../../lib/analytics';
import { categoryLabel, documentUrl, gameImage, gameThumb, loadGameContent, type Game, type GameContent, type GuideSection } from '../../data/games';

type SectionKey = 'overview' | 'research' | 'materials' | 'play' | 'learning' | 'debrief' | 'gallery' | 'resources';

const sectionTitles: Record<SectionKey, [string, string]> = {
  overview: ['Overview', 'สรุป'],
  research: ['Research & origin', 'ชื่อเรื่อง / งานวิจัย'],
  materials: ['Materials', 'อุปกรณ์'],
  play: ['How to use', 'วิธีการใช้งาน'],
  learning: ['Embedded learning', 'องค์ความรู้สอดแทรก'],
  debrief: ['Debriefing', 'แนวทางการสรุปผลการใช้งาน'],
  gallery: ['Images & source materials', 'ภาพและสื่อจากต้นฉบับ'],
  resources: ['Original documents', 'เอกสารต้นฉบับ'],
};

const shortTitle = (title: string) => title.replace(/\s*\(.*\)\s*$/, '');

function Guide({ content, section, lang, tr }: { content: GameContent; section: GuideSection; lang: Lang; tr: (en: string, th: string) => string }) {
  const thai = content.th[section];
  if (lang === 'th' && thai) return <div className="game-prose" dangerouslySetInnerHTML={{ __html: thai }} />;
  const text = content.en[section];
  if (!text) return null;
  const List = section === 'play' ? 'ol' : 'ul';
  return (
    <div className="game-prose">
      {Array.isArray(text) ? <List>{text.map(item => <li key={item}>{item}</li>)}</List> : <p>{text}</p>}
      {thai && content.sourceLang !== 'en' && (
        <details className="game-original">
          <summary>{tr('Read the original Thai text', 'อ่านข้อความภาษาไทยจากต้นฉบับ')}</summary>
          <div lang="th" dangerouslySetInnerHTML={{ __html: thai }} />
        </details>
      )}
    </div>
  );
}

interface Viewer { images: string[]; index: number }

function ImageGrid({ images, title, onOpen }: { images: string[]; title: string; onOpen: (index: number) => void }) {
  const { tr } = useLang();
  return (
    <div className="game-gallery">
      {images.map((name, i) => (
        <button key={name} type="button" onClick={() => onOpen(i)} aria-label={`${tr('Enlarge image', 'ขยายภาพ')} ${i + 1}: ${title}`}>
          <img src={gameThumb(name)} alt="" loading="lazy" />
          <span>{String(i + 1).padStart(2, '0')}</span>
        </button>
      ))}
    </div>
  );
}

export default function GameDetail({ game }: { game: Game }) {
  const { lang, tr } = useLang();
  const { hash } = useLocation();
  const [content, setContent] = useState<GameContent | null>(null);
  const [viewer, setViewer] = useState<Viewer | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const title = game.title[lang];

  useEffect(() => {
    let live = true;
    setContent(null);
    loadGameContent(game.id)?.then(c => { if (live) setContent(c); });
    return () => { live = false; };
  }, [game.id]);

  useEffect(() => { document.title = `${shortTitle(title)} | ${lang === 'th' ? 'คลังเกม' : 'Game Library'} | TENRM Lab`; }, [title, lang]);

  // Section links (e.g. /games/07#play) can only scroll once the guide has loaded.
  useEffect(() => {
    if (content && hash) document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
  }, [content, hash]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (viewer && !d.open) d.showModal();
    if (!viewer && d.open) d.close();
  }, [viewer]);

  const step = (delta: number) => setViewer(v => v && { ...v, index: (v.index + delta + v.images.length) % v.images.length });

  if (!content) {
    return <div className="page container game-loading"><p>{tr('Loading the game guide…', 'กำลังโหลดคู่มือเกม…')}</p></div>;
  }

  const keys: SectionKey[] = [
    'overview', 'research', 'materials', 'play',
    ...(content.en.learning || content.th.learning ? ['learning' as const] : []),
    ...(content.en.debrief || content.th.debrief ? ['debrief' as const] : []),
    'gallery', 'resources',
  ];
  const fileType = (file: string) => file.split('.').pop()!.toUpperCase();
  const isEnglishSource = content.sourceLang === 'en';

  const body = (key: SectionKey) => {
    switch (key) {
      case 'research':
        return (
          <div className="game-prose">
            <p>{content.research[lang]}</p>
            <p><strong>{tr('Source', 'ที่มา')}:</strong> {content.source[lang]}</p>
            <h3>{tr('Format & themes', 'รูปแบบและหัวข้อ')}</h3>
            <p>{tr('Facilitated learning activity. See the original document for the specific format and equipment.', 'กิจกรรมการเรียนรู้แบบมีผู้นำเกม โปรดดูรูปแบบและอุปกรณ์ในเอกสารต้นฉบับ')}</p>
            <div className="game-tags">{game.tags.map(t => <span key={t.en} className="tag">{t[lang]}</span>)}</div>
          </div>
        );
      case 'gallery':
        return (
          <div className="game-prose">
            <p>{tr('Select an image to enlarge it. Images come from the original document and keep their original text.', 'คลิกภาพเพื่อขยาย ภาพอุปกรณ์และกิจกรรมมาจากเอกสารต้นฉบับ และคงข้อความตามภาพเดิม')}</p>
            {content.photos.length > 0 ? (
              <>
                <h3>{tr('The game in practice', 'ภาพบรรยากาศการใช้งาน')}</h3>
                <ImageGrid images={content.photos} title={title} onOpen={index => setViewer({ images: content.photos, index })} />
              </>
            ) : (
              <p className="game-note">{tr('This document has no separate activity photos; equipment and learning materials are shown below.', 'เอกสารนี้ไม่มีภาพบรรยากาศการใช้งานแยกไว้ ภาพด้านล่างเป็นอุปกรณ์และสื่อประกอบ')}</p>
            )}
            {content.materialsImages.length > 0 && (
              <details className="game-original" open={content.photos.length === 0}>
                <summary>{tr('Equipment & learning materials', 'ภาพอุปกรณ์และสื่อประกอบ')} ({content.materialsImages.length})</summary>
                <ImageGrid images={content.materialsImages} title={title} onOpen={index => setViewer({ images: content.materialsImages, index })} />
              </details>
            )}
          </div>
        );
      case 'resources':
        return (
          <div className="game-resources">
            <div className="game-resource">
              <div>
                <strong>{shortTitle(title)} · {fileType(content.document)}</strong>
                <p>{isEnglishSource
                  ? tr('Original English Word document, with the full rules and the game’s conceptual model.', 'เอกสาร Word ต้นฉบับภาษาอังกฤษ รวมกติกาทั้งหมดและแผนภาพแบบจำลองเกม')
                  : tr('Original Thai Word document, with detailed rules, tables and source images.', 'เอกสาร Word ภาษาไทย รวมรายละเอียดกติกา ตาราง และภาพต้นฉบับ')}</p>
              </div>
              <a className="btn btn-primary" href={documentUrl(content.document)} onClick={() => countDownload(`game-${content.document}`, shortTitle(title))}>{tr('Download', 'ดาวน์โหลด')} <span aria-hidden="true">↓</span></a>
            </div>
            {content.extraFiles.map(x => (
              <div className="game-resource" key={x.file}>
                <div><strong>{x.label[lang]}</strong></div>
                <a className="btn btn-ghost" href={documentUrl(x.file)} target="_blank" rel="noreferrer" onClick={() => countDownload(`game-${x.file}`, x.label.en)}>{tr('Open', 'เปิด')} <span aria-hidden="true">↗</span></a>
              </div>
            ))}
            <p className="game-note">{tr('Some guides refer to separate Excel workbooks and print kits that were not supplied. The download is the available Word document.', 'เอกสารบางเกมอ้างถึงไฟล์ Excel และชุดพิมพ์แยก ซึ่งไม่ได้อยู่ในชุดเอกสารที่ได้รับ ไฟล์ที่ดาวน์โหลดได้เป็นเอกสาร Word ที่มีอยู่จริง')}</p>
          </div>
        );
      default:
        return <Guide content={content} section={key} lang={lang} tr={tr} />;
    }
  };

  const current = viewer && viewer.images[viewer.index];

  return (
    <div className="page games game-detail">
      <div className="container">
        <div className="game-topbar">
          <nav className="game-crumb" aria-label={tr('Breadcrumb', 'เส้นทาง')}>
            <Link to="/games">← {tr('Game library', 'คลังเกม')}</Link> <span aria-hidden="true">/</span> <span>{game.id}</span>
          </nav>
          <a className="btn btn-ghost game-adapt-link" href={adaptSite} target="_blank" rel="noreferrer">{tr('Visit ADAPT-Nan', 'ไปที่เว็บไซต์ ADAPT-Nan')} <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <header className="container game-hero">
        <div>
          <p className="eyebrow">{categoryLabel(game.category)[lang]} · {game.id}</p>
          <h1>{title}</h1>
          <p className="lead">{game.intro[lang]}</p>
          <GameMeta game={game} />
          <div className="game-actions">
            <a className="btn btn-primary" href={documentUrl(content.document)} onClick={() => countDownload(`game-${content.document}`, shortTitle(title))}>{tr('Download document', 'ดาวน์โหลดเอกสาร')} <span aria-hidden="true">↓</span></a>
            <button type="button" className="btn btn-ghost" onClick={() => window.print()}>{tr('Print this guide', 'พิมพ์หน้านี้')}</button>
          </div>
        </div>
        <figure className={`game-hero-media fit-${game.coverFit}`}><img src={gameImage(game.cover)} alt={title} /></figure>
      </header>

      {(isEnglishSource || lang === 'en') && (
        <div className="container">
          <p className="game-callout">{isEnglishSource
            ? tr('Reading guide · Summarised from the English source document. For the full rules and conceptual model, see the original document.', 'เนื้อหาภาษาไทยของเกมนี้เป็นบทสรุปที่แปลจากเอกสารต้นฉบับภาษาอังกฤษ สำหรับกติกาและรายละเอียดทั้งหมด โปรดดูเอกสารต้นฉบับ')
            : 'English reading guide · Summarised from the Thai source. For complete rule tables, card conditions and print layouts, see the original document. Image text remains in its original language.'}</p>
        </div>
      )}

      <div className="container game-layout section-end">
        <nav className="game-toc" aria-label={tr('In this guide', 'เนื้อหาในหน้านี้')}>
          <p>{tr('In this guide', 'เนื้อหาในหน้านี้')}</p>
          <ol>{keys.map(k => <li key={k}><a href={`#${k}`}>{tr(...sectionTitles[k])}</a></li>)}</ol>
        </nav>
        <article>
          {keys.map((k, i) => (
            <section key={k} id={k} className="game-section">
              <h2><span>{String(i + 1).padStart(2, '0')}</span>{tr(...sectionTitles[k])}</h2>
              {body(k)}
            </section>
          ))}
        </article>
      </div>

      <dialog ref={dialog} className="game-viewer" onClose={() => setViewer(null)} onClick={e => { if (e.target === e.currentTarget) setViewer(null); }}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
        {viewer && current && (
          <>
            <img src={gameImage(current)} alt={`${title} — ${tr('image', 'ภาพ')} ${viewer.index + 1}`} />
            <p>{shortTitle(title)} · {viewer.index + 1} / {viewer.images.length}</p>
            <button type="button" className="game-viewer-close" onClick={() => setViewer(null)} aria-label={tr('Close image', 'ปิดภาพ')}>×</button>
            {viewer.images.length > 1 && <>
              <button type="button" className="game-viewer-prev" onClick={() => step(-1)} aria-label={tr('Previous image', 'ภาพก่อนหน้า')}>‹</button>
              <button type="button" className="game-viewer-next" onClick={() => step(1)} aria-label={tr('Next image', 'ภาพถัดไป')}>›</button>
            </>}
          </>
        )}
      </dialog>
    </div>
  );
}
