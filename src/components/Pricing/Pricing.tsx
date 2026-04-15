'use client';

import Link from 'next/link';
import styles from './Pricing.module.css';

const plans = [
  {
    id: 'plan-starter',
    name: 'Starter',
    price: '$39/month',
    desc: 'Close deals while you sleep.',
  },
  {
    id: 'plan-pro',
    name: 'Professional',
    price: '$129/month',
    desc: 'Close more deals. Faster.',
    featured: true,
  },
  {
    id: 'plan-enterprise',
    name: 'Enterprise',
    price: 'Custom',
    desc: 'Close at scale.',
  },
];

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-heading">
      <div className={styles.container}>

        <span className={styles.eyebrow}>Pricing</span>
        <h2 id="pricing-heading" className={styles.headline}>
          Lock in lifetime<br />pricing now.
        </h2>

        <div className={styles.table} role="list">
          {plans.map((plan) => (
            <div
              key={plan.id}
              id={plan.id}
              className={`${styles.row} ${plan.featured ? styles.rowFeatured : ''}`}
              role="listitem"
            >
              <span className={styles.planName}>{plan.name}</span>
              <span className={styles.planPrice}>{plan.price}</span>
              <span className={styles.planDesc}>{plan.desc}</span>
            </div>
          ))}
        </div>

        <Link href="#waitlist" className={styles.cta} id="pricing-cta">
          Join the Waitlist
        </Link>

      </div>
    </section>
  );
}
