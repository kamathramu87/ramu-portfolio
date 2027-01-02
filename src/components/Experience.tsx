import { experiences } from '../data/experience';

export default function Experience() {
  return (
    <section id="work" className="section">
      <h2>Where I’ve done it</h2>
      <div className="roles">
        {experiences.map((item, i) => (
          <details key={item.id} open={i === 0}>
            <summary>
              <h3>{item.company}</h3>
              <span>{item.role}</span>
              <span>{item.period}</span>
              <i aria-hidden="true" />
            </summary>
            <ul>
              {item.highlights.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </section>
  );
}
