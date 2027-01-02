import { useLocation } from 'react-router-dom';

export default function Footer() {
  // On the home page the footer continues the yellow contact block above it.
  const isHome = useLocation().pathname === '/';

  return (
    <footer className={isHome ? 'site-footer' : 'site-footer site-footer-alone'}>
      <span>Ramu Dataengineering Services, Voorburg. KVK 86199390</span>
      <span>© {new Date().getFullYear()} Ramu Kamath</span>
    </footer>
  );
}
