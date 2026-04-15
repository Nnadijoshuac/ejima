'use client';

import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.container}>
        <div className={styles.brand}>
          <Image src="/ejima_logo.png" alt="Ejima" width={24} height={24} className={styles.logoImg} />
          <span className={styles.logoText}>Ejima</span>
        </div>
        <p className={styles.tagline}>Close Deals While You Sleep.</p>

        <nav className={styles.nav} aria-label="Footer navigation">
          {['About', 'Blog', 'Contact'].map((link, i, arr) => (
            <span key={link} className={styles.navItem}>
              <Link href="#" className={styles.navLink}>{link}</Link>
              {i < arr.length - 1 && <span className={styles.sep} aria-hidden="true">|</span>}
            </span>
          ))}
        </nav>

        <div className={styles.socials}>
          <a href="#" className={styles.socialLink} aria-label="Twitter/X">𝕏</a>
          <a href="#" className={styles.socialLink} aria-label="LinkedIn">LinkedIn</a>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copyright}>© {year} Ejima</span>
          <div className={styles.legal}>
            <Link href="#" className={styles.legalLink}>Privacy</Link>
            <Link href="#" className={styles.legalLink}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
