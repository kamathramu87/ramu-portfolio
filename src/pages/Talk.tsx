import { useCallback, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/** The loadx slides, filling the window. `StartTalk` opens this page in full screen. */
export default function Talk() {
  const frame = useRef<HTMLIFrameElement>(null);
  const navigate = useNavigate();
  const started = Boolean((useLocation().state as { started?: boolean } | null)?.started);

  // Back to where the button was pressed, or to the home page for visitors who opened a link to the slides.
  const leave = useCallback(() => {
    if (started) navigate(-1);
    else navigate('/');
  }, [navigate, started]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.current?.contentWindow || event.data !== 'close-talk') return;
      const isFullscreen = Boolean(document.fullscreenElement);
      if (isFullscreen) document.exitFullscreen();
      // When started from the button, onFullscreenChange does the leaving.
      if (!isFullscreen || !started) leave();
    };
    // Escape leaves full screen without a key event, so that ends the presentation too.
    const onFullscreenChange = () => {
      if (started && !document.fullscreenElement) leave();
    };
    window.addEventListener('message', onMessage);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('message', onMessage);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
    };
  }, [leave, started]);

  return (
    <iframe
      ref={frame}
      className="talk-frame"
      src="/talks/loadx.html"
      title="Presentation: data loading patterns using Spark"
      onLoad={() => frame.current?.contentWindow?.focus()}
    />
  );
}
