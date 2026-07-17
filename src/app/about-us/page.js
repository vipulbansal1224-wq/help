export default function AboutUs() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '2rem' }}>About Us</h1>
        <div className="card">
          <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>
            Helpful Dialysis Centre was founded with a singular, vital mission: to provide free, life-saving dialysis sessions to patients who cannot afford the high costs of regular treatment.
          </p>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
            Guided by the values of kindness and selfless service, our organization works tirelessly to ensure that healthcare is a right, not a privilege. We organize medical relief camps, raise funds for patients in need, and build community support structures that turn compassion into meaningful change.
          </p>
          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: 'var(--primary-color)' }}>Our Vision</h3>
            <p>To create a world where no one has to lose their life simply because they cannot afford medical treatment.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
