import fs from 'fs';
import path from 'path';

function getContent() {
  const filePath = path.join(process.cwd(), 'content.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export default function DialysisSewa() {
  const { dialysisSewa } = getContent();

  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem' }}>{dialysisSewa.heading}</h1>
        <div className="card">
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>{dialysisSewa.intro}</p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem', lineHeight: '1.8' }}>
            {dialysisSewa.services.map((svc, i) => (
              <li key={i}><strong>{svc.label}:</strong> {svc.desc}</li>
            ))}
          </ul>
          <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>{dialysisSewa.helpHeading}</h3>
            <p>{dialysisSewa.helpText}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
