export default function Services() {
  return (
    <section id="what" className="section">
      <h2>What I can do for you</h2>
      <div className="services">
        <div>
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <rect x="4" y="52" width="76" height="26" rx="13" fill="#16181d" />
            <rect x="14" y="29" width="56" height="18" rx="9" fill="#16181d" />
            <rect x="26" y="6" width="32" height="18" rx="9" fill="#fff" />
          </svg>
          <h3>Build the platform</h3>
          <p>I designed the Databricks lakehouse on Azure for ABN AMRO’s next Data &amp; AI platform.</p>
        </div>
        <div>
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <path d="M70 42A28 28 0 1 1 58 19" fill="none" stroke="#16181d" strokeWidth="14" strokeLinecap="round" />
            <circle cx="42" cy="42" r="11" fill="#ffc42e" />
          </svg>
          <h3>Keep it running</h3>
          <p>I cut infrastructure cost by 30% at Datlinq, and run Airflow on Kubernetes at ABN AMRO.</p>
        </div>
        <div>
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <rect x="6" y="6" width="72" height="72" rx="24" fill="#ffc42e" />
            <path d="M26 43L38 55L60 31" fill="none" stroke="#16181d" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h3>Make data trusted</h3>
          <p>I rolled out Unity Catalog for governance across the bank, and built a framework that monitors data quality.</p>
        </div>
      </div>
    </section>
  );
}
