export default function DialysisSewa() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem' }}>Dialysis Sewa</h1>
        <div className="card">
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            Our core mission revolves around providing high-quality, completely free dialysis to underprivileged kidney failure patients.
          </p>
          <ul style={{ paddingLeft: '1.5rem', marginBottom: '2rem', lineHeight: '1.8' }}>
            <li><strong>Free Dialysis:</strong> Covering the full cost of regular dialysis sessions for patients in need.</li>
            <li><strong>Medical Counseling:</strong> Expert guidance on diet, lifestyle, and coping with chronic kidney disease.</li>
            <li><strong>Medicine Distribution:</strong> Subsidized or free essential medicines related to kidney health.</li>
          </ul>
          <div style={{ background: 'var(--primary-light)', padding: '1.5rem', borderRadius: 'var(--radius-md)' }}>
            <h3 style={{ color: 'var(--primary-dark)', marginBottom: '0.5rem' }}>How You Can Help</h3>
            <p>Each dialysis session costs money. Your generous donations ensure that patients do not have to skip a session due to financial constraints.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
