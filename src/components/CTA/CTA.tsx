'use client';

import Link from 'next/link';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section} id="waitlist" aria-labelledby="cta-heading">
      <div className={styles.container}>
        <h2 id="cta-heading" className={styles.headline}>
          First 500 close deals<br />at locked pricing.
        </h2>
        <p className={styles.sub}>Forever.</p>
        <Link href="#waitlist" className={styles.cta} id="cta-join-waitlist">
          Join the Waitlist
        </Link>
        <p className={styles.footnote}>No credit card required.</p>
      </div>
    </section>
  );
}
