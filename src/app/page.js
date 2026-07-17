import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import styles from './page.module.css';

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function Home() {
  const { home } = getContent();

  return (
    <>
      <section className={styles.hero} style={{ backgroundImage: `url('${home.heroImage}')` }}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <h1>{home.heroHeading}</h1>
          <p style={{ whiteSpace: 'pre-line' }}>{home.heroSubtext}</p>
          <div className={styles.heroActions}>
            <Link href={home.heroCta1Href} className="btn btn-accent">{home.heroCta1Label}</Link>
            <Link href={home.heroCta2Href} className="btn btn-primary">{home.heroCta2Label}</Link>
          </div>
        </div>
      </section>

      <section className={styles.services}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>{home.servicesHeading}</h2>
            <p>{home.servicesSubtext}</p>
          </div>
          <div className={styles.servicesGrid}>
            {home.services.map((svc, i) => (
              <div className="card" key={i}>
                <h3>{svc.title}</h3>
                <p>{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container text-center">
          <h2>{home.ctaHeading}</h2>
          <p>{home.ctaText}</p>
          <div style={{ marginTop: '2rem' }}>
            <Link href={home.ctaBtnHref} className="btn btn-accent" style={{ transform: 'scale(1.1)' }}>
              {home.ctaBtnLabel}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
