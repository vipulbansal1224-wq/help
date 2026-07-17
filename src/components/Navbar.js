'use client';
import Link from 'next/link';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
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
          <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about-us" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link href="/dialysis-sewa" onClick={() => setIsOpen(false)}>Dialysis Sewa</Link>
          <Link href="/media-corner" onClick={() => setIsOpen(false)}>Media Corner</Link>
          <Link href="/blog" onClick={() => setIsOpen(false)}>Blog</Link>
          <Link href="/contact-us" onClick={() => setIsOpen(false)}>Contact Us</Link>
          <Link href="/donate-now" className="btn btn-accent" onClick={() => setIsOpen(false)}>
            Donate Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
