'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ProblemSolution() {
  return (
    <section className="relative w-full" id="problem-solution">
      
      {/* Problem Area - Dark & Heavy */}
      <div className="bg-slate-950 py-32 md:py-48 text-white relative overflow-hidden text-center flex flex-col items-center">
        {/* Decorative background element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-transparent to-transparent blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 flex flex-col items-center text-center w-full">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 text-xs font-black uppercase tracking-[0.3em] text-slate-500 text-center block w-full"
          >
            The Problem
          </motion.span>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-12 text-center w-full"
          >
            You&apos;re losing money <br />
            <span className="text-slate-700 italic">while you sleep.</span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-8 text-xl md:text-2xl text-slate-400 font-medium max-w-3xl mx-auto w-full text-center flex flex-col items-center"
          >
            <p className="text-center w-full">
              A prospect visits your site. They&apos;re interested. They hit &quot;contact&quot; and get silence. <br />
              <span className="text-white border-b-2 border-slate-800 pb-1 inline-block">So they move on.</span>
            </p>
            <p className="text-center w-full">
              Meanwhile, you&apos;re manually qualifying tire-kickers, explaining the same thing over and over, blocking calendar slots for people who cancel. 
            </p>
            <p className="text-slate-200 text-2xl md:text-3xl font-bold tracking-tight pt-4 text-center w-full">
              Your best work is buried under noise.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Solution Area - Light & Premium */}
      <div className="bg-[#fafafa] pb-32 md:pb-48 relative flex flex-col items-center w-full">
        {/* Negative margin to pull the solution card up into the dark area */}
        <div className="mx-auto max-w-5xl px-6 -mt-20 relative z-20 w-full flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[40px] md:rounded-[64px] border border-slate-200 p-8 md:p-20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] flex flex-col items-center text-center w-full"
          >
            <div className="mb-10 flex flex-col items-center text-center w-full">
              <span className="mb-6 inline-block rounded-full bg-indigo-50 px-6 py-2 text-[0.7rem] font-black uppercase tracking-[0.2em] text-indigo-600 text-center mx-auto">
                The Solution
              </span>
              <h3 className="text-4xl md:text-6xl font-black tracking-tight text-slate-950 mb-6 text-center w-full">
                Ejima solves this.
              </h3>
              <p className="text-lg md:text-2xl text-slate-600 font-medium max-w-2xl leading-relaxed text-center mx-auto">
                It thinks like you. Moves at human speed. <br className="hidden md:block" /> 
                Protects your calendar. Books meetings directly.
              </p>
            </div>

            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-4 mb-16 w-full mx-auto">
              {[
                { icon: '🧠', label: 'Real Instincts' },
                { icon: '📅', label: 'Auto Booking' },
                { icon: '⚡', label: 'Human Speed' },
                { icon: '🛡️', label: 'Time Protection' }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-3 bg-slate-50 border border-slate-100 rounded-2xl">
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-bold text-slate-800 tracking-tight">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="w-full h-px bg-linear-to-r from-transparent via-slate-200 to-transparent mb-16 mx-auto" />

            <div className="flex flex-col items-center gap-12 w-full text-center">
              <div className="space-y-2 w-full text-center">
                <p className="text-sm font-bold text-slate-400 uppercase tracking-[0.3em] text-center w-full">No chatbot.</p>
                <p 
                  className="text-5xl md:text-7xl font-extrabold tracking-tight text-indigo-600 text-center w-full"
                  style={{ fontFamily: 'var(--font-sniglet)' }}
                >
                  You, automated.
                </p>
              </div>

              <Link 
                href="#waitlist" 
                className="group relative inline-flex items-center justify-center rounded-full bg-slate-950 px-16 py-6 text-xl font-bold text-white transition-all duration-300 hover:bg-indigo-600 hover:ring-[12px] hover:ring-indigo-50 active:scale-95 overflow-hidden mx-auto"
              >
                <span className="relative z-10">Join the Waitlist</span>
                <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}
