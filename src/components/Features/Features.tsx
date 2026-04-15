'use client';

import styles from './Features.module.css';

const features = [
  {
    id: 'feature-thinks',
    icon: '🧠',
    iconBg: '#eff6ff',
    title: 'It Will Think Like You',
    description:
      'Your decision framework. Your instincts. Conversations feel natural because the reasoning is authentic.',
  },
  {
    id: 'feature-speed',
    icon: '⚡',
    iconBg: '#fef9c3',
    title: 'It Will Move at Human Speed',
    description:
      'Typing delays. Natural rhythm. Prospects won\'t feel rushed. They\'ll feel like they\'re having a real conversation.',
  },
  {
    id: 'feature-time',
    icon: '💰',
    iconBg: '#dcfce7',
    title: 'It Will Protect Your Time',
    description:
      'Only qualified prospects get your calendar. You stop giving free work to people who were never going to buy.',
  },
  {
    id: 'feature-calendar',
    icon: '📅',
    iconBg: '#fae8ff',
    title: 'It Will Book Your Calendar',
    description:
      'Direct integration. Blocked times. No double-bookings. No surprises.',
  },
];

export default function Features() {
  return (
    <section className={styles.section} id="features" aria-labelledby="features-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>What we&apos;re building</span>
          <h2 id="features-heading" className={styles.title}>
            Your digital twin.
          </h2>
        </div>

        <div className={styles.grid}>
          {features.map((feature) => (
            <div key={feature.id} className={styles.card} id={feature.id}>
              <div className={styles.iconWrap} style={{ background: feature.iconBg }}>
                <span className={styles.icon} role="img" aria-label={feature.title}>
                  {feature.icon}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
