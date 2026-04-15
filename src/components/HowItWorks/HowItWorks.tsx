'use client';

import styles from './HowItWorks.module.css';

const steps = [
  {
    id: 'step-lands',
    number: '01',
    title: 'They land on your site',
    description: 'Ejima says hello — feels personal, not robotic. A chat bubble, not a pop-up.',
    feeling: 'They feel welcomed',
  },
  {
    id: 'step-explain',
    number: '02',
    title: 'They explain what they need',
    description: 'Ejima asks smart follow-ups. Not a form. A real conversation that makes them feel understood.',
    feeling: 'They feel heard',
  },
  {
    id: 'step-qualify',
    number: '03',
    title: 'Ejima learns what matters',
    description: 'Budget, timeline, decision authority. Naturally. No interrogation. They share because they want to.',
    feeling: 'They feel seen',
  },
  {
    id: 'step-book',
    number: '04',
    title: 'They book a slot into your calendar',
    description: 'Directly. No "let me check and get back to you." They choose from your actual availability.',
    feeling: 'They feel like they won something',
  },
  {
    id: 'step-wake',
    number: '05',
    title: 'You wake up to a qualified meeting',
    description: 'Full conversation history. Their budget. Their timeline. Their biggest concern. No surprises.',
    feeling: 'You feel in control',
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section} id="how-it-works" aria-labelledby="how-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>The prospect&apos;s experience</span>
          <h2 id="how-heading" className={styles.title}>
            How Ejima works
          </h2>
          <p className={styles.subtitle}>
            From first message to booked meeting — and why each step makes them <em>want</em> to work with you.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div key={step.id} className={styles.step} id={step.id}>
              <div className={styles.stepLeft}>
                <div className={styles.stepNumber}>{step.number}</div>
                {i < steps.length - 1 && <div className={styles.connector} aria-hidden="true" />}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
                <span className={styles.stepFeeling}>{step.feeling}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
