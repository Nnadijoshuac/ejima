'use client';

import styles from './Problem.module.css';

export default function Problem() {
  return (
    <section className={styles.section} id="problem" aria-labelledby="problem-heading">
      <div className={styles.container}>

        <span className={styles.eyebrow}>The Problem</span>

        <h2 id="problem-heading" className={styles.headline}>
          Right now, you&apos;re<br />losing deals.
        </h2>

        <div className={styles.story}>
          <p className={styles.storyLine}>A prospect lands on your site.</p>
          <p className={styles.storyLine}>Interested. Ready to buy.</p>
          <p className={styles.storyLine}>They hit &ldquo;contact.&rdquo;</p>
          <p className={styles.storyLine}>Nothing happens.</p>
          <p className={`${styles.storyLine} ${styles.storyAccent}`}>They move on.</p>
          <p className={`${styles.storyLine} ${styles.storyDim}`}>You never know they existed.</p>
        </div>

        <div className={styles.divider} aria-hidden="true" />

        <p className={styles.body}>
          Meanwhile, you&apos;re wasting time qualifying people who can&apos;t afford you. Who don&apos;t actually need you. Who waste your calendar slots.
        </p>
        <p className={`${styles.body} ${styles.bodyCloser}`}>
          Your real deals are buried under noise.
        </p>

      </div>
    </section>
  );
}
