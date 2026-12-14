import { useRef, useState, type FormEvent, type MouseEvent } from 'react';
import { useLang } from '../lib/lang';
import { countDownload, countPaperOpen } from '../lib/analytics';
import {
  downloadFormUrl, forgetDownloader, keepYears, logDownload, orgTypes, privacyContact, purposes,
  saveDownloader, savedDownloader, type Downloader,
} from '../lib/downloads';
import './DownloadForm.css';

/** A file on this site (key = its path), or a link to a paper elsewhere (key = the entry's id). */
export type PaperItem = { kind: 'file' | 'link'; key: string; title: string };
type Pending = PaperItem & { href: string };

const text = (f: FormData, key: string) => String(f.get(key) ?? '').trim();

/**
 * Asks for the visitor's details before they first download or open a paper, then sends one row
 * per click to the lab's Sheet. Use onDownload on each paper link and render form once on the page.
 */
export function useDownloadForm() {
  const { lang, tr } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [pending, setPending] = useState<Pending | null>(null);
  const [who, setWho] = useState(savedDownloader);
  const active = Boolean(downloadFormUrl);

  const record = (d: Downloader | null, item: PaperItem, href: string) => {
    // The Sheet's File column holds the file, or the address of the paper's page.
    if (d) logDownload(d, item.kind === 'file' ? item.key : href, item.title, lang);
    if (item.kind === 'file') countDownload(item.key, item.title); else countPaperOpen(item.key, item.title);
  };

  const onDownload = (e: MouseEvent<HTMLAnchorElement>, item: PaperItem) => {
    const href = e.currentTarget.href;
    if (active && !who) {
      e.preventDefault();
      setPending({ ...item, href });
      dialog.current?.showModal();
      return;
    }
    record(who, item, href);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    dialog.current?.close();
    if (text(f, 'website')) return; // Filled in only by spam robots.
    const d: Downloader = {
      name: text(f, 'name'),
      email: text(f, 'email'),
      organisation: text(f, 'organisation'),
      orgType: text(f, 'orgType'),
      purpose: text(f, 'purpose'),
      contactOk: f.get('contactOk') === 'on',
    };
    saveDownloader(d);
    setWho(d);
    if (!pending) return;
    record(d, pending, pending.href);
    // Still part of the click on the form's button, so the browser allows the new tab.
    const tab = window.open(pending.href, '_blank');
    if (tab) tab.opener = null; else window.location.href = pending.href;
  };

  const forget = () => { forgetDownloader(); setWho(null); };

  const form = active ? (
    <dialog ref={dialog} className="dl-dialog" aria-labelledby="dl-title" onClose={() => setPending(null)}>
      <form className="dl-form" onSubmit={submit}>
        <h2 id="dl-title">{pending?.kind === 'link' ? tr('Before you open this paper', 'ก่อนเปิดผลงานนี้') : tr('Before you download', 'ก่อนดาวน์โหลด')}</h2>
        <p className="dl-lead">{tr('Please tell us who you are. We ask only once: after that, papers on this device open straight away.', 'กรุณากรอกข้อมูลของท่าน เราจะถามเพียงครั้งเดียว หลังจากนั้นผลงานจะเปิดได้ทันทีบนอุปกรณ์นี้')}</p>
        {pending && <p className="dl-file">{pending.title}</p>}

        <label className="dl-field">
          <span>{tr('Full name', 'ชื่อ-นามสกุล')}</span>
          <input name="name" required maxLength={120} autoComplete="name" />
        </label>
        <label className="dl-field">
          <span>{tr('Email', 'อีเมล')}</span>
          <input name="email" type="email" required maxLength={160} autoComplete="email" />
        </label>
        <label className="dl-field">
          <span>{tr('Organisation', 'หน่วยงาน')}</span>
          <input name="organisation" required maxLength={160} autoComplete="organization" placeholder={tr('e.g. Chulalongkorn University, or Independent', 'เช่น จุฬาลงกรณ์มหาวิทยาลัย หรือ บุคคลทั่วไป')} />
        </label>

        <fieldset className="dl-types">
          <legend>{tr('Type of organisation', 'ประเภทหน่วยงาน')}</legend>
          {orgTypes.map(o => (
            <label key={o.id}><input type="radio" name="orgType" value={o.id} required /> {o.label[lang]}</label>
          ))}
        </fieldset>

        <label className="dl-field">
          <span>{tr('Purpose', 'วัตถุประสงค์')} <small>{tr('(optional)', '(ไม่บังคับ)')}</small></span>
          <select name="purpose" defaultValue="">
            <option value="">{tr('Choose…', 'เลือก…')}</option>
            {purposes.map(p => <option key={p.id} value={p.id}>{p.label[lang]}</option>)}
          </select>
        </label>

        <label className="dl-check">
          <input type="checkbox" name="consent" required />
          <span>{tr('I agree that TENRM Lab keeps these details as described below.', 'ข้าพเจ้ายินยอมให้ห้องปฏิบัติการ TENRM เก็บข้อมูลนี้ตามที่ระบุด้านล่าง')}</span>
        </label>
        <label className="dl-check">
          <input type="checkbox" name="contactOk" />
          <span>{tr('The lab may email me about related work.', 'ห้องปฏิบัติการสามารถส่งอีเมลถึงข้าพเจ้าเกี่ยวกับงานที่เกี่ยวข้องได้')}</span>
        </label>

        <p className="dl-privacy">
          {tr(
            `TENRM Lab (Department of Biology, Faculty of Science, Chulalongkorn University) keeps these details, with the papers you open or download, to understand who uses its work and, if you agree, to contact you. Only lab staff can see them. They are deleted after ${keepYears} years. To see or delete your details, email `,
            `ห้องปฏิบัติการ TENRM (ภาควิชาชีววิทยา คณะวิทยาศาสตร์ จุฬาลงกรณ์มหาวิทยาลัย) เก็บข้อมูลนี้พร้อมรายการผลงานที่ท่านเปิดหรือดาวน์โหลด เพื่อทราบว่าใครใช้ผลงานของเรา และเพื่อติดต่อท่านหากท่านยินยอม เฉพาะบุคลากรของห้องปฏิบัติการเท่านั้นที่เข้าถึงข้อมูลได้ ข้อมูลจะถูกลบเมื่อครบ ${keepYears} ปี หากต้องการดูหรือลบข้อมูลของท่าน ติดต่อ `,
          )}
          <a href={`mailto:${privacyContact}`}>{privacyContact}</a>.
        </p>

        <input className="dl-trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="dl-actions">
          <button type="button" className="btn btn-ghost" onClick={() => dialog.current?.close()}>{tr('Cancel', 'ยกเลิก')}</button>
          <button type="submit" className="btn btn-primary">{pending?.kind === 'link'
            ? <>{tr('Open paper', 'เปิดผลงาน')} <span aria-hidden="true">↗</span></>
            : <>{tr('Download', 'ดาวน์โหลด')} <span aria-hidden="true">↓</span></>}</button>
        </div>
      </form>
    </dialog>
  ) : null;

  return { active, who, forget, onDownload, form };
}
