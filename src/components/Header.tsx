import { Link } from 'react-router-dom';
import SectionLink from './SectionLink';

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-name">Ramu Kamath</Link>
      <nav aria-label="Sections">
        <SectionLink section="work">Work</SectionLink>
        <SectionLink section="colleagues">Colleagues</SectionLink>
        <SectionLink section="writing">Writing</SectionLink>
      </nav>
      <SectionLink section="contact">Contact</SectionLink>
    </header>
  );
}
