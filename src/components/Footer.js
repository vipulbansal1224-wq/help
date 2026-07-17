import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <h3 className={styles.footerBrand}>Helpful Dialysis Centre</h3>
          <p className={styles.footerDesc}>
            Providing free, life-saving dialysis sessions to those in need. Join our mission to bring hope to kidney patients.
          </p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className={styles.footerLinks}>
            <li><Link href="/about-us">About Us</Link></li>
            <li><Link href="/dialysis-sewa">Dialysis Sewa</Link></li>
            <li><Link href="/media-corner">Media Corner</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h4>Get Involved</h4>
          <ul className={styles.footerLinks}>
            <li><Link href="/donate-now">Donate Now</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} Helpful Dialysis Centre. All rights reserved.</p>
      </div>
    </footer>
  );
}
