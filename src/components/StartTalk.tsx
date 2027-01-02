import { useNavigate } from 'react-router-dom';

export default function StartTalk() {
  const navigate = useNavigate();

  function start() {
    // Browsers only allow full screen straight from a click. Where there is none (iPhone), the slides fill the page.
    document.documentElement.requestFullscreen?.()?.catch(() => {});
    navigate('/talks/loadx', { state: { started: true } });
  }

  return (
    <section id="talk" className="section">
      <div className="talk">
        <div>
          <h2>How I load data with Spark</h2>
          <p>
            loadx is my open source library for loading Delta tables. These slides show its five loading
            patterns, with real runs in Databricks notebooks.
          </p>
          <div className="actions">
            <button type="button" className="btn" onClick={start}>Start the presentation</button>
            <a className="btn btn-line" href="/loadx/">Read the docs</a>
          </div>
        </div>
        <img
          src="/talks/loadx.webp"
          alt="Slide listing five loading patterns: SCD2, SCD1, overwrite, append and CDC"
          width={1280}
          height={720}
          loading="lazy"
        />
      </div>
    </section>
  );
}
