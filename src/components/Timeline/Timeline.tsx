'use client';

import styles from './Timeline.module.css';

const milestones = [
  {
    id: 'timeline-beta',
    phase: 'Q2 2026',
    title: 'Beta. Start closing deals.',
  },
  {
    id: 'timeline-launch',
    phase: 'Q3 2026',
    title: 'Public launch. Price goes up. Yours stays the same.',
  },
];

export default function Timeline() {
  return (
    <section className={styles.section} id="timeline" aria-labelledby="timeline-heading">
      <div className={styles.container}>

        <span className={styles.eyebrow}>Timeline</span>
        <h2 id="timeline-heading" className={styles.headline}>When</h2>

        <div className={styles.milestones}>
          {milestones.map((m) => (
            <div key={m.id} id={m.id} className={styles.milestone}>
              <span className={styles.phase}>{m.phase}</span>
              <span className={styles.dash} aria-hidden="true">—</span>
              <p className={styles.title}>{m.title}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
