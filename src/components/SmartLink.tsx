import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

// Internal paths use the router; full URLs open in a new tab with ↗.
export default function SmartLink({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  if (/^https?:\/\//.test(to)) {
    return <a className={className} href={to} target="_blank" rel="noreferrer">{children} ↗</a>;
  }
  return <Link className={className} to={to}>{children} →</Link>;
}
