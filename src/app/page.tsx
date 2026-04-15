import { FloatingHeader } from '@/components/ui/floating-header';
import Hero from '@/components/Hero/Hero';
import Problem from '@/components/Problem/Problem';
import Solution from '@/components/Solution/Solution';
import Pricing from '@/components/Pricing/Pricing';
import Timeline from '@/components/Timeline/Timeline';
import FAQ from '@/components/FAQ/FAQ';
import CTA from '@/components/CTA/CTA';
import Footer from '@/components/Footer/Footer';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Dot grid background */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none fixed inset-0 -z-10',
          'bg-[radial-gradient(color-mix(in_oklab,var(--color-foreground,#000)_12%,transparent)_1px,transparent_1px)]',
          'bg-[size:24px_24px]',
        )}
      />

      {/* Navbar */}
      <div className="sticky top-5 z-50 w-full flex justify-center px-4">
        <div className="w-full max-w-3xl">
          <FloatingHeader />
        </div>
      </div>

      <main id="main-content">
        <Hero />
        <Problem />
        <Solution />
        <Pricing />
        <Timeline />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
