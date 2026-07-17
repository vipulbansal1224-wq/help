import fs from 'fs';
import path from 'path';

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function AboutUs() {
  const { about } = getContent();

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem' }}>{about.heading}</h1>
        <div className="card">
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>{about.para1}</p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>{about.para2}</p>
          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--primary-color)' }}>{about.visionHeading}</h3>
            <p>{about.visionText}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
