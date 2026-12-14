import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { navItems, navPath } from '../lib/nav';
import { adaptSite } from '../data/adapt';
import { useCounts } from '../lib/analytics';
import { useLang } from '../lib/lang';
import './Footer.css';

/** Visits and downloads for the whole site, from GoatCounter. Hidden when the counter is off. */
function SiteStats() {
  const { lang, tr } = useLang();
  const counts = useCounts(['TOTAL', 'downloads', 'opens']);
  const { TOTAL: total, downloads, opens } = counts;
  if (typeof total !== 'number' || typeof downloads !== 'number' || typeof opens !== 'number') return null;
  // GoatCounter's total also holds the two counts sent for each download and each paper opened.
  const visits = Math.max(total - 2 * (downloads + opens), 0);
  const n = (x: number) => x.toLocaleString(lang === 'th' ? 'th-TH' : 'en-GB');
  return <p className="footer-stats">{tr(`${n(visits)} visits · ${n(downloads)} downloads · ${n(opens)} papers opened`, `เข้าชม ${n(visits)} ครั้ง · ดาวน์โหลด ${n(downloads)} ครั้ง · เปิดผลงาน ${n(opens)} ครั้ง`)}</p>;
}

const Footer: React.FC = () => {
  const { t } = useTranslation();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-info">
          <h3>TENRM Lab</h3>
          <p>{t('footer.name')}</p>
          <p className="footer-address">{t('footer.address')}</p>
        </div>
        <nav aria-label={t('footer.sitemap')}>
          <h4>{t('footer.explore')}</h4>
          <ul>{navItems.map(item => <li key={item}><Link to={navPath(item)}>{t(`navbar.${item}`)}</Link></li>)}</ul>
        </nav>
        <nav aria-label={t('footer.projects')}>
          <h4>{t('footer.projects')}</h4>
          <ul>
            <li><a href={adaptSite} target="_blank" rel="noreferrer">ADAPT-Nan ↗</a></li>
            <li><Link to="/games">{t('footer.games')}</Link></li>
            <li><a href="https://anyflip.com/homepage/tqmmg/" target="_blank" rel="noreferrer">{t('footer.books')} ↗</a></li>
          </ul>
        </nav>
      </div>
      <div className="container footer-copy">
        <p>&copy; {new Date().getFullYear()} TENRM Lab · {t('footer.university')}</p>
        <SiteStats />
      </div>
    </footer>
  );
};

export default Footer;
