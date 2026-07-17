import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import styles from './Footer.module.css';

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function Footer() {
  const { footer } = getContent();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div>
          <h3 className={styles.footerBrand}>{footer.brandName}</h3>
          <p className={styles.footerDesc}>{footer.description}</p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
            {footer.facebook && (
              <a href={footer.facebook} target="_blank" rel="noopener noreferrer" style={{ color: '#a5d8dd' }}>Facebook</a>
            )}
            {footer.instagram && (
              <a href={footer.instagram} target="_blank" rel="noopener noreferrer" style={{ color: '#a5d8dd' }}>Instagram</a>
            )}
          </div>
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
          <h4>Contact</h4>
          <ul className={styles.footerLinks}>
            <li><a href={`tel:${footer.phone}`}>{footer.phone}</a></li>
            <li><a href={`mailto:${footer.email}`}>{footer.email}</a></li>
            <li><Link href="/donate-now">Donate Now</Link></li>
            <li><Link href="/contact-us">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>&copy; {new Date().getFullYear()} {footer.copyright}</p>
      </div>
    </footer>
  );
}
