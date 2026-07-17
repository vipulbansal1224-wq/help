import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContent} animate-fade-in`}>
          <h1>Work and serve for the upliftment and harmony of society.</h1>
          <p>
            Bhagavad Gita (Adhyaya 3, Shloka 20) — <em>लोकसंग्रहमेवापि संपश्यन्कर्तुमर्हसि ।</em>
            <br/><br/>
            Join Helpful Dialysis Centre in providing life-saving free dialysis to the underprivileged.
          </p>
          <div className={styles.heroActions}>
            <Link href="/donate-now" className="btn btn-accent">Donate Now</Link>
            <Link href="/about-us" className="btn btn-primary">Learn More</Link>
          </div>
        </div>
      </section>

      <section className={styles.services}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2>Our Mission & Impact</h2>
            <p>Guided by the values of kindness and selfless service, we work for the welfare of all.</p>
          </div>
          
          <div className={styles.servicesGrid}>
            <div className="card">
              <h3>Free Dialysis Sessions</h3>
              <p>We provide completely free dialysis for patients who cannot afford the high costs of regular treatment, ensuring they receive the care they need to survive.</p>
            </div>
            <div className="card">
              <h3>Medical Relief Camps</h3>
              <p>Each effort reflects our belief that healthcare is a right, not a privilege — a step toward a healthier, stronger society.</p>
            </div>
            <div className="card">
              <h3>Community Support</h3>
              <p>Every child deserves the chance to dream, learn, and grow. Through our collective efforts, we bring hope, education, and care to those who need it most.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className="container text-center">
          <h2>Together, We Create Brighter Futures</h2>
          <p>Your contribution can save a life today. Support our mission to provide free dialysis and medical care to those in desperate need.</p>
          <div style={{ marginTop: '2rem' }}>
            <Link href="/donate-now" className="btn btn-accent" style={{ transform: 'scale(1.1)' }}>
              Make a Donation
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
