import { Fragment } from 'react';
import { certificationGroups } from '../data/certifications';

const total = certificationGroups.reduce((sum, group) => sum + group.names.length, 0);

export default function Certifications() {
  return (
    <section className="section certs">
      <h2>{total} certifications</h2>
      <dl>
        {certificationGroups.map((group) => (
          <Fragment key={group.issuer}>
            <dt>{group.issuer}</dt>
            <dd>{group.names.join(', ')}</dd>
          </Fragment>
        ))}
      </dl>
    </section>
  );
}
