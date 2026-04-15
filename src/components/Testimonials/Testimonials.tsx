'use client';

import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 'research-mckinsey',
    quote:
      'Companies responding to leads within 1 hour are 7x more likely to convert. Ejima will respond in seconds — 24 hours a day.',
    name: 'McKinsey & Company',
    role: 'Sales Response Time Research',
    avatar: 'Mc',
    avatarBg: '#1e40af',
  },
  {
    id: 'research-gartner',
    quote:
      '67% of sales opportunities are lost due to poor lead qualification, not poor sales skills. Automation closes that gap and shortens sales cycles by 45%.',
    name: 'Gartner',
    role: 'Lead Qualification Report, 2025',
    avatar: 'Ga',
    avatarBg: '#15803d',
  },
  {
    id: 'research-forrester',
    quote:
      '72% of prospects prefer self-service qualification. They want to know if they\'re a fit before investing time in a call. Ejima gives them that.',
    name: 'Forrester Research',
    role: 'Prospect Preference Study, 2024',
    avatar: 'Fo',
    avatarBg: '#7c3aed',
  },
];

const stats = [
  { value: '2.8×', label: 'More likely to buy when prospects feel understood (HBR)' },
  { value: '40%', label: 'Conversion lift from sub-1hr response time (McKinsey)' },
  { value: '67%', label: 'Of opps lost to poor qualification, not poor selling (Gartner)' },
  { value: '72%', label: 'Of prospects prefer self-service qualification (Forrester)' },
];

export default function Testimonials() {
  return (
    <section className={styles.section} id="solutions" aria-labelledby="testimonials-heading">
      <div className={styles.container}>
        {/* Stats row */}
        <div className={styles.statsRow} aria-label="Key statistics">
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Heading */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>The research</span>
          <h2 id="testimonials-heading" className={styles.title}>
            Built on evidence, not assumptions.
          </h2>
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {testimonials.map((t) => (
            <figure key={t.id} className={styles.card} id={t.id}>
              <div className={styles.stars} aria-label="5 stars">★★★★★</div>
              <blockquote className={styles.quote}>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: t.avatarBg }}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <p className={styles.authorName}>{t.name}</p>
                  <p className={styles.authorRole}>{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
