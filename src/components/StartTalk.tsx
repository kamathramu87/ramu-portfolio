import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { chapters } from '../data/talk';

const formatTime = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

export default function StartTalk() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  function start() {
    // Browsers only allow full screen straight from a click. Where there is none (iPhone), the slides fill the page.
    document.documentElement.requestFullscreen?.()?.catch(() => {});
    navigate('/talks/loadx', { state: { started: true } });
  }

  return (
    <section id="talk" className="section">
      <div className="talk">
        <div className="talk-intro">
          <h2>How I load data with Spark</h2>
          <p>loadx is my open source library for loading Delta tables. Watch it all, or pick the chapter you need.</p>
        </div>
        <button type="button" className="talk-video" aria-label="Play the video">
          <img src="/talks/loadx-video.webp" alt="" width={1280} height={720} />
          <svg viewBox="0 0 96 96" aria-hidden="true">
            <circle cx="48" cy="48" r="48" fill="#ffc42e" />
            <path d="M39 31L66 48L39 65Z" fill="#16181d" stroke="#16181d" strokeWidth="7" strokeLinejoin="round" />
          </svg>
        </button>
        <ol className="chapters">
          {chapters.map(({ title, start: at }, index) => (
            <li key={at}>
              <button type="button" aria-current={index === current} onClick={() => setCurrent(index)}>
                <span>{title}</span>
                <span>{formatTime(at)}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="actions">
          <button type="button" className="btn" onClick={start}>Click through the slides</button>
          <a className="btn btn-line" href="/loadx/">Read the docs</a>
        </div>
      </div>
    </section>
  );
}
