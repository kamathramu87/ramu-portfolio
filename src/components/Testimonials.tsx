// The first quote is shown large.
const testimonials = [
  {
    name: 'Diena Mahran',
    context: 'Freelance data architect, 2022',
    quote: 'Known by the business, PO’s and data modellers as the go to person when it comes to developing data platforms.',
    photo: '/diena.png',
  },
  {
    name: 'Maarten Kalff',
    context: 'Managed Ramu directly, 2020',
    quote: 'One of these people who really make the team more than the sum of the parts.',
    photo: '/maarten.png',
  },
  {
    name: 'Shanker Somanchi',
    context: 'Business intelligence consultant, 2018',
    quote: 'He is fun to talk to and it makes connecting to him and working with him lot easier.',
    photo: '/shanker.png',
  },
];

export default function Testimonials() {
  return (
    <section id="colleagues" className="section">
      <h2>What colleagues say</h2>
      <div className="quotes">
        {testimonials.map((t) => (
          <figure key={t.name}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <img src={t.photo} alt="" />
              <span>
                <b>{t.name}</b>
                <br />
                {t.context}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
