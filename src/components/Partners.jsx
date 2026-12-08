import { accountabilityPartners, partnersIntro, programmePartners } from '../partners.js';

export default function Partners({ compact = false }) {
  return (
    <section className={`partners${compact ? ' is-compact' : ''}`} aria-label="Our partners in Bulawayo">
      <h2 className="partners-title">Our partners in Bulawayo</h2>
      {!compact && <p className="partners-intro">{partnersIntro}</p>}
      <h3 className="partners-label">Mentorship and physical programmes</h3>
      <ul className="partners-list">
        {programmePartners.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      <h3 className="partners-label">Enforcement and accountability</h3>
      <ul className="partners-list">
        {accountabilityPartners.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
