'use client';

import styles from './Research.module.css';

const stats = [
  {
    value: '2.8×',
    label: 'more likely to buy when prospects feel understood',
    source: '— Harvard Business Review',
  },
  {
    value: '40%',
    label: 'conversion lift from sub-1hr response time',
    source: '— McKinsey & Company',
  },
  {
    value: '67%',
    label: 'of opportunities lost to poor qualification, not poor selling',
    source: '— Gartner',
  },
  {
    value: '72%',
    label: 'of prospects prefer self-service qualification',
    source: '— Forrester Research',
  },
];

export default function Research() {
  return (
    <section className={styles.section} id="research" aria-labelledby="research-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Research Backing This</span>
          <h2 id="research-heading" className={styles.title}>
            The data behind the strategy.
          </h2>
        </div>

        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.value}>{stat.value}</div>
              <p className={styles.label}>{stat.label}</p>
              <span className={styles.source}>{stat.source}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
