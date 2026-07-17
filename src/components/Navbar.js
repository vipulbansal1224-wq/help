'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar({ navbarData }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="glass-header">
      <div className={`container ${styles.navbar}`}>
        <Link href="/" className={styles.logo}>
          <span>Helpful Dialysis</span> Centre
        </Link>

        <button
          className={styles.mobileToggle}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          <span className={styles.hamburger}></span>
        </button>

        <nav className={`${styles.navLinks} ${isOpen ? styles.open : ''}`}>
          {navbarData.links.map((link, i) => (
            <Link key={i} href={link.href} onClick={() => setIsOpen(false)}>
              {link.label}
            </Link>
          ))}
          <Link href={navbarData.ctaHref} className="btn btn-accent" onClick={() => setIsOpen(false)}>
            {navbarData.ctaLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}
