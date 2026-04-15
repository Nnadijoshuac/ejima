'use client';

import { useState } from 'react';
import styles from './FAQ.module.css';

const faqs = [
  { id: 'faq-chatbot',  q: 'Is it a chatbot?',      a: 'No. It closes deals.' },
  { id: 'faq-custom',   q: 'Can I customize it?',   a: 'Yes. Train it on how you sell.' },
  { id: 'faq-when',     q: 'When is it ready?',     a: 'Beta Q2. Live Q3 2026.' },
  { id: 'faq-data',     q: 'Is my data safe?',      a: 'Encrypted. GDPR compliant.' },
  { id: 'faq-refund',   q: 'Refund?',               a: '30 days. No questions.' },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (id: string) => setOpen(open === id ? null : id);

  return (
    <section className={styles.section} id="faq" aria-labelledby="faq-heading">
      <div className={styles.container}>

        <span className={styles.eyebrow}>FAQ</span>
        <h2 id="faq-heading" className={styles.headline}>Questions</h2>

        <div className={styles.list}>
          {faqs.map((faq) => {
            const isOpen = open === faq.id;
            return (
              <div key={faq.id} className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`} id={faq.id}>
                <button
                  className={styles.question}
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-answer`}
                  id={`${faq.id}-btn`}
                >
                  <span>{faq.q}</span>
                  <svg className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                    viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5"
                      strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div
                  id={`${faq.id}-answer`}
                  role="region"
                  aria-labelledby={`${faq.id}-btn`}
                  className={`${styles.answer} ${isOpen ? styles.answerOpen : ''}`}
                >
                  <p>{faq.a}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
