import fs from 'fs';
import path from 'path';
import styles from './contact.module.css';

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function ContactUs() {
  const { contact } = getContent();

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem', textAlign: 'center' }}>{contact.heading}</h1>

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
                <p>{contact.address}</p>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-color)' }}>Phone</h4>
                <p><a href={`tel:${contact.phone}`} style={{ color: 'white' }}>{contact.phone}</a></p>
              </div>
              <div>
                <h4 style={{ color: 'var(--accent-color)' }}>Email</h4>
                <p><a href={`mailto:${contact.email}`} style={{ color: 'white' }}>{contact.email}</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
