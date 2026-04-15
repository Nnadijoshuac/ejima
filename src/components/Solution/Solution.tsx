'use client';

import styles from './Solution.module.css';

const stats = [
  { value: '2.8×', label: 'more likely to close when they feel understood' },
  { value: '40%', label: 'conversion lift from instant response' },
  { value: '67%', label: 'of deals lost to slow qualification' },
];

export default function Solution() {
  return (
    <section className={styles.section} id="solution" aria-labelledby="solution-heading">
      <div className={styles.container}>

        <span className={styles.eyebrow}>The Solution</span>

        <h2 id="solution-heading" className={styles.headline}>
          Ejima closes deals<br />while you sleep.
        </h2>

        <div className={styles.body}>
          <p>It qualifies like you would. Books meetings into your calendar. Handles objections. Asks the right questions.</p>
          <p>You wake up to qualified prospects ready to buy.</p>
          <p className={styles.closer}>No tire-kickers. No noise. Just deals.</p>
        </div>

        <div className={styles.stats} aria-label="Research statistics">
          {stats.map((s) => (
            <div key={s.value} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
