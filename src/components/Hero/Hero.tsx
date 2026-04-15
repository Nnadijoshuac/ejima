
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './Hero.module.css';
import ReminderCalendar from './ReminderCalendar';
import FolderCard from '@/components/ui/FolderCard';

/* ── Floating card sub-components ── */

function StickyNote() {
  return (
    <div
      className={`${styles.floatingCard} ${styles.stickyNote}`}
      aria-hidden="true"
      style={{ transform: 'rotate(-6deg)' }}
    >
      <div className={styles.pinIcon}>📍</div>
      <div className={styles.noteLines}>
        <p>New lead qualified:</p>
        <p>Budget  Timeline</p>
        <p>Decision-maker</p>
        <p>Meeting booked</p>
      </div>
    </div>
  );
}


function TasksCard() {
  const tasks = [
    { num: 8, label: 'Qualify inbound leads', date: 'Ongoing', progress: 80, color: '#f97316' },
    { num: 3, label: 'Book discovery calls', date: 'Auto', progress: 100, color: '#10b981' },
  ];
  return (
    <FolderCard aria-hidden="true" color="#F1F3F4">
      <h4 className={styles.tasksTitle}>Today&apos;s tasks</h4>

      {tasks.map((t) => (
        <div key={t.label} className={styles.tasksInner}>
          <div className={styles.taskRow}>
            <div className={styles.taskBadge} style={{ background: t.color }}>
              {t.num}
            </div>
            <div className={styles.taskInfo}>
              <span className={styles.taskLabel}>{t.label}</span>
              <span className={styles.taskDate}>{t.date}</span>
            </div>
            <div className={styles.taskAvatars}>
              <div className={styles.avatar} style={{ background: '#f59e0b' }} />
              <div className={styles.avatar} style={{ background: '#3b82f6' }} />
            </div>
            <span className={styles.progressPct} style={{ color: t.progress > 100 ? '#ef4444' : '#374151' }}>
              {t.progress}%
            </span>
          </div>
          <div className={styles.progressBar}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.min(t.progress, 100)}%`, background: t.color }}
            />
          </div>
        </div>
      ))}
    </FolderCard>
  );
}

function IntegrationsCard() {
  return (
    <div className={`${styles.floatingCard} ${styles.integrationsCard}`} aria-hidden="true">
      <span className={styles.integrationsLabel}>100+ Integrations</span>
      <div className={styles.integrationIcons}>

        {/* Gmail */}
        <div className={styles.integrationIcon} title="Gmail">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://api.iconify.design/logos:google-gmail.svg" alt="Gmail" width={32} height={32} />
        </div>

        {/* Slack */}
        <div className={styles.integrationIcon} title="Slack">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://api.iconify.design/logos:slack-icon.svg" alt="Slack" width={30} height={30} />
        </div>

        {/* Telegram */}
        <div className={styles.integrationIcon} title="Telegram">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://api.iconify.design/logos:telegram.svg" alt="Telegram" width={30} height={30} />
        </div>

      </div>
    </div>
  );
}

/* ── Hanging Sign ── */
function HangingSign() {
  return (
    <div className={styles.hangingSignWrap}>
      <div className={styles.hangingSignInner}>
        {/* V-shaped rope triangle from central pin */}
        <svg width="160" height="48" viewBox="0 0 160 62" className={styles.hangingRopeSvg}>
          {/* Left rope — pin down to left hole (y=62: board top 48 + 14px inside) */}
          <line x1="80" y1="5" x2="17" y2="62" stroke="#9c8468" strokeWidth="1.8" strokeLinecap="round" />
          {/* Right rope — pin down to right hole */}
          <line x1="80" y1="5" x2="143" y2="62" stroke="#9c8468" strokeWidth="1.8" strokeLinecap="round" />
          {/* Pin head */}
          <circle cx="80" cy="5" r="5.5" fill="#374151" />
          <circle cx="80" cy="5" r="3" fill="#6b7280" />
          <circle cx="80" cy="4" r="1.2" fill="rgba(255,255,255,0.5)" />
        </svg>
        <div className={styles.hangingBoard}>Coming Soon</div>
      </div>
    </div>
  );
}

/* ── Analog Clock ── */
function AnalogClock() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!time) {
    return (
      <div className={`${styles.floatingCard} ${styles.clockCard}`} aria-label="Analog clock">
        <div className="w-[88px] h-[88px]" />
      </div>
    );
  }

  const cx = 44, cy = 44;
  const arm = (deg: number, r: number) => ({
    x: Number((cx + r * Math.cos((deg - 90) * (Math.PI / 180))).toFixed(4)),
    y: Number((cy + r * Math.sin((deg - 90) * (Math.PI / 180))).toFixed(4)),
  });
  const s = time.getSeconds();
  const m = time.getMinutes();
  const h = time.getHours() % 12;
  const secDeg = s * 6;
  const minDeg = m * 6 + s * 0.1;
  const hrDeg = h * 30 + m * 0.5;
  const hEnd = arm(hrDeg, 22); const mEnd = arm(minDeg, 30); const sEnd = arm(secDeg, 33);

  return (
    <div className={`${styles.floatingCard} ${styles.clockCard}`} aria-label="Analog clock">
      <svg width="64" height="64" viewBox="0 0 88 88">
        {/* Face */}
        <circle cx={cx} cy={cy} r="42" fill="white" stroke="#e5e7eb" strokeWidth="1.5" />
        {/* Tick marks */}
        {Array.from({ length: 12 }).map((_, i) => {
          const p1 = arm(i * 30, i % 3 === 0 ? 31 : 35);
          const p2 = arm(i * 30, 40);
          return <line key={i} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y}
            stroke={i % 3 === 0 ? '#1f2937' : '#d1d5db'}
            strokeWidth={i % 3 === 0 ? 2.5 : 1.2} strokeLinecap="round" />;
        })}
        {/* Hour hand */}
        <line x1={cx} y1={cy} x2={hEnd.x} y2={hEnd.y} stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
        {/* Minute hand */}
        <line x1={cx} y1={cy} x2={mEnd.x} y2={mEnd.y} stroke="#374151" strokeWidth="2.5" strokeLinecap="round" />
        {/* Second hand */}
        <line x1={cx} y1={cy} x2={sEnd.x} y2={sEnd.y} stroke="#ef4444" strokeWidth="1.2" strokeLinecap="round" />
        {/* Center dot */}
        <circle cx={cx} cy={cy} r="3.5" fill="#1f2937" />
        <circle cx={cx} cy={cy} r="1.5" fill="#ef4444" />
      </svg>
    </div>
  );
}

/* ── Main Hero ── */
export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  // Subtle parallax on mouse move
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (clientX - cx) / cx;
      const dy = (clientY - cy) / cy;
      const cards = hero.querySelectorAll<HTMLElement>('[data-parallax]');
      cards.forEach((card) => {
        const depth = parseFloat(card.dataset.parallax || '1');
        card.style.transform = `translate(${dx * depth * 10}px, ${dy * depth * 8}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className={styles.hero} ref={heroRef} id="hero" aria-labelledby="hero-heading">
      <div className={styles.bgPattern} aria-hidden="true" />
      <div className={styles.container}>
        {/* Floating cards */}
        <div className={styles.stickyWrap} data-parallax="1.5">
          <StickyNote />
        </div>
        <div className={styles.reminderWrap} data-parallax="2">
          <ReminderCalendar className={styles.floatingCard} />
        </div>
        <div className={styles.tasksWrap} data-parallax="1.2">
          <TasksCard />
        </div>
        <div className={styles.integrationsWrap} data-parallax="1.8">
          <IntegrationsCard />
        </div>
        {/* Ghost folders — decorative, lower opacity */}
        <div className={styles.ghostFolderLeft} data-parallax="0.8" aria-hidden="true">
          <FolderCard color="#ffffff" />
        </div>
        <div className={styles.ghostFolderRight} data-parallax="1.0" aria-hidden="true">
          <FolderCard color="#ffffff" />
        </div>


        {/* Analog clock */}
        <div className={styles.clockWrap} data-parallax="1.4">
          <AnalogClock />
        </div>

        <div className={styles.center}>
          <HangingSign />
          <div className={styles.brand}>
            <span className={styles.brandName}>Ejima</span>
            <span className={styles.brandTagline}>Your Digital Twin</span>
          </div>
          <h1 id="hero-heading" className={styles.headline}>
            Close deals while you sleep<br />
          </h1>
          <p className={styles.subheadline}>
            That&apos;s what we&apos;re building.
          </p>
          <Link href="#waitlist" className={styles.ctaButton} id="hero-cta">
            Join the Waitlist
          </Link>
        </div>
      </div>
    </section>
  );
}
