import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Scrolls to the section a SectionLink asked for, or to the top of a newly opened page. */
export default function ScrollManager() {
  const location = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    // Back, forward and reload: leave the position to the browser.
    if (navigationType === 'POP') return;

    const section = (location.state as { section?: string } | null)?.section;
    const target = section && document.getElementById(section);
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location, navigationType]);

  return null;
}
