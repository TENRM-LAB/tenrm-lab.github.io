import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { useLang } from '../lib/lang';
import data from '../data/games.json';
import './Games.css';

const oldAddresses: Record<string, string> = data.oldAddresses;

// The game library lives in its own repository (gamerepocu/gamerepocu) and is
// published separately on GitHub Pages; this tab shows it inside the lab site.
export default function Games() {
  const { tr } = useLang();
  const { slug } = useParams();
  const [loaded, setLoaded] = useState(false);

  const id = slug && (data.games.some(g => g.id === slug) ? slug : oldAddresses[slug]);
  if (slug && !id) return <Navigate to="/games" replace />;
  const src = id ? `${data.library}#game/${id}` : data.library;

  return (
    <div className="page games-page">
      <header className="games-head">
        <div className="container games-head-inner">
          <div>
            <p className="eyebrow">{tr('Game library', 'คลังเกม')}</p>
            <h1>{tr('Learning games', 'เกมเพื่อการเรียนรู้')}</h1>
            <p className="lead">
              {tr(
                `${data.games.length} facilitated games on biodiversity, forests, water, agriculture and urban nature — with guides, rules and materials.`,
                `${data.games.length} เกมเพื่อการเรียนรู้เรื่องความหลากหลายทางชีวภาพ ป่าไม้ น้ำ เกษตรกรรม และธรรมชาติในเมือง พร้อมคู่มือ กติกา และสื่อประกอบ`,
              )}
            </p>
          </div>
          <div className="games-head-links">
            <a className="btn btn-ghost" href={src} target="_blank" rel="noreferrer">
              {tr('Open full screen', 'เปิดเต็มหน้าจอ')} <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href={data.repository} target="_blank" rel="noreferrer">
              {tr('Source on GitHub', 'ซอร์สโค้ดบน GitHub')} ↗
            </a>
          </div>
        </div>
      </header>
      <div className="games-frame" aria-busy={!loaded}>
        {!loaded && <p className="games-loading">{tr('Loading the game library…', 'กำลังโหลดคลังเกม…')}</p>}
        <iframe
          src={src}
          title={tr('TENRM Lab game library', 'คลังเกม TENRM Lab')}
          onLoad={() => setLoaded(true)}
        />
      </div>
    </div>
  );
}
