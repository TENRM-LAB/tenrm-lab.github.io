import { useLang } from '../../lib/lang';
import type { Game } from '../../data/games';

export default function GameMeta({ game }: { game: Game }) {
  const { lang, tr } = useLang();
  return (
    <span className="game-meta">
      <span><span className="visually-hidden">{tr('Players', 'ผู้เล่น')}: </span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5" /><circle cx="17" cy="9" r="2.4" /><path d="M16 14.2c2.3.2 3.9 1.7 4.5 4.8" /></svg>{game.players[lang]}</span>
      <span><span className="visually-hidden">{tr('Duration', 'ระยะเวลา')}: </span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>{game.time[lang]}</span>
    </span>
  );
}
