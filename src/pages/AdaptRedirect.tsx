import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useLang } from '../lib/lang';
import { adaptUrl } from '../data/adapt';

// Old /adapt/... addresses now forward to the ADAPT-Nan website.
export default function AdaptRedirect() {
  const { tr } = useLang();
  const page = useParams()['*']?.split('/')[0];
  const target = adaptUrl(page);

  useEffect(() => { window.location.replace(target); }, [target]);

  return (
    <div className="page container" style={{ padding: '4rem 0' }}>
      <p>{tr('Taking you to the ADAPT-Nan website…', 'กำลังไปยังเว็บไซต์ ADAPT-Nan…')} <a className="text-link" href={target}>{target}</a></p>
    </div>
  );
}
