import { Link, Navigate, useParams } from 'react-router-dom';
import { useLang } from '../lib/lang';
import { games, oldGameAddresses } from '../data/games';
import GameLibrary from './games/GameLibrary';
import GameDetail from './games/GameDetail';
import './games/Games.css';

export default function Games() {
  const { tr } = useLang();
  const { slug } = useParams();
  if (!slug) return <GameLibrary />;

  const game = games.find(g => g.id === slug);
  if (game) return <GameDetail key={game.id} game={game} />;
  if (oldGameAddresses[slug]) return <Navigate to={`/games/${oldGameAddresses[slug]}`} replace />;

  return (
    <div className="page container game-missing section-end">
      <p className="eyebrow">{tr('Game library', 'คลังเกม')}</p>
      <h1>{tr('Game not found', 'ไม่พบเกมนี้')}</h1>
      <p className="lead">{tr('This link may be incorrect. Choose a game from the library to continue.', 'ลิงก์อาจไม่ถูกต้อง เลือกเกมจากคลังเพื่อดำเนินการต่อ')}</p>
      <Link className="btn btn-primary" to="/games">{tr('Back to the library', 'กลับไปคลังเกม')} →</Link>
    </div>
  );
}
