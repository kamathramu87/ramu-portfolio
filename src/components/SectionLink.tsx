import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface SectionLinkProps {
  section: string;
  className?: string;
  children: ReactNode;
}

/**
 * Link to a section of the home page, from any page.
 * HashRouter owns the URL hash, so a plain `href="#work"` would be read as a route.
 * ScrollManager does the scrolling.
 */
export default function SectionLink({ section, className, children }: SectionLinkProps) {
  return (
    <Link to="/" state={{ section }} className={className}>
      {children}
    </Link>
  );
}
