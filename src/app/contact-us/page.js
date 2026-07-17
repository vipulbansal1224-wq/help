import styles from './contact.module.css';

export default function ContactUs() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>Contact Us</h1>
        
        <div className={styles.contactGrid}>
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Get In Touch</h2>
            <form className={styles.contactForm}>
              <div className={styles.formGroup}>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="John Doe" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="john@example.com" required />
              </div>
              <div className={styles.formGroup}>
                <label htmlFor="message">Your Message</label>
                <textarea id="message" rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </div>

          <div className="card" style={{ background: 'var(--primary-dark)', color: 'white' }}>
            <h2 style={{ marginBottom: '1.5rem', color: 'var(--accent-light)' }}>Our Office</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h4 style={{ color: 'var(--accent-color)' }}>Address</h4>
                <p>123 Help Avenue, Healthcare City, State, 123456</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-color)' }}>Phone</h4>
                <p>+91 98765 43210</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-color)' }}>Email</h4>
                <p>info@helpfuldialysiscentre.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
