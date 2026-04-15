'use client';

import { useEffect, useState } from 'react';

export default function ReminderCalendar({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
  }, []);

  const date = now ?? new Date();
  const year = date.getFullYear();
  const month = date.getMonth();
  const todayNum = date.getDate();
  const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

  // Build full grid for current month
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div
      className={className}
      aria-hidden="true"
      style={{
        width: 280,
        borderRadius: 10,
        overflow: 'hidden',
        fontFamily: "'Google Sans', 'Roboto', sans-serif",
        boxShadow: '0 2px 3px rgba(0,0,0,0.32), 0 4px 8px rgba(0,0,0,0.18)',
        background: '#fff',
        display: 'flex',
        flexDirection: 'column',
        transform: 'rotate(6deg)',
        ...style,
      }}
    >
      {/* Top header bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 10px 5px', borderBottom: '1px solid #e8eaed' }}>
        <span style={{ fontSize: 10.5, fontWeight: 600, color: '#3c4043' }}>{monthLabel}</span>
        <div style={{ display: 'flex', gap: 2 }}>
          <div style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
              <path d="M7 2L4 5l3 3" stroke="#5f6368" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div style={{ width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="8" height="8" viewBox="0 0 10 10" fill="none">
              <path d="M3 2l3 3-3 3" stroke="#5f6368" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Body: calendar grid left, events right */}
      <div style={{ display: 'flex', flex: 1 }}>

        {/* Left — mini calendar grid */}
        <div style={{ padding: '6px 8px 8px', borderRight: '1px solid #e8eaed', flexShrink: 0 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 16px)', textAlign: 'center', gap: '1px 0' }}>
            {['S','M','T','W','T','F','S'].map((d, i) => (
              <span key={i} style={{ fontSize: 7.5, color: '#70757a', fontWeight: 500, lineHeight: '14px' }}>{d}</span>
            ))}
            {cells.map((d, i) => (
              <span
                key={i}
                style={{
                  fontSize: 8,
                  fontWeight: d === todayNum ? 700 : 400,
                  color: d === todayNum ? '#fff' : d === null ? 'transparent' : '#3c4043',
                  background: d === todayNum ? '#1a73e8' : 'transparent',
                  borderRadius: '50%',
                  width: 15,
                  height: 15,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '1px auto',
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        {/* Right — events */}
        <div style={{ padding: '6px 9px 7px', display: 'flex', flexDirection: 'column', gap: 5, flex: 1 }}>
          <div style={{ fontSize: 8.5, fontWeight: 600, color: '#70757a', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 2 }}>
            Today · {dayName}
          </div>

          {/* Event 1 */}
          <div style={{
            background: '#e8f0fe', borderRadius: 4, padding: '5px 7px',
            borderLeft: '2px solid #1a73e8',
          }}>
            <span style={{ fontSize: 9, fontWeight: 600, color: '#1a73e8', display: 'block', lineHeight: 1.3 }}>Discovery Call — Alex C.</span>
            <span style={{ fontSize: 8, color: '#5f6368' }}>10:00 – 10:30 AM</span>
          </div>

          {/* Event 2 */}
          <div style={{
            background: '#e6f4ea', borderRadius: 4, padding: '5px 7px',
            borderLeft: '2px solid #34a853',
          }}>
            <span style={{ fontSize: 9, fontWeight: 600, color: '#1e8e3e', display: 'block', lineHeight: 1.3 }}>Intro — Priya M. (Ejima qualified)</span>
            <span style={{ fontSize: 8, color: '#5f6368' }}>2:00 – 2:45 PM</span>
          </div>
        </div>

      </div>
    </div>
  );
}
