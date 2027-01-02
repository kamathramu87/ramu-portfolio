import SectionLink from './SectionLink';

// The query string stops browsers from serving an old CV after the PDF is regenerated.
const CV_URL = `/RamuKamath-CV.pdf?v=${Date.now()}`;

export default function Hero() {
  return (
    <section className="section hero">
      <div>
        <h1>I build data platforms for banks.</h1>
        <p>
          I’m Ramu, a senior data platform engineer in the Netherlands. Right now I work on ABN AMRO’s
          Databricks lakehouse on Azure.
        </p>
        <div className="actions">
          <SectionLink section="contact" className="btn">Get in touch</SectionLink>
          <a className="btn btn-line" href={CV_URL} download="RamuKamath-CV.pdf">Download CV</a>
        </div>
      </div>
      <div className="portrait">
        <div>
          <img
            src="/ramu.webp"
            alt="Ramu Kamath, smiling, in a dark suit and white shirt"
            width={440}
            height={540}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  );
}
