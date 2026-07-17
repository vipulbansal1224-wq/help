export default function DonateNow() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', minHeight: '60vh' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ color: 'var(--primary-dark)', fontSize: '3rem', marginBottom: '1rem' }}>Make a Difference Today</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '3rem', color: 'var(--text-muted)' }}>
          Your donation brings hope and life to someone who needs it most. Every contribution matters.
        </p>

        <div className="card" style={{ textAlign: 'left', padding: '3rem' }}>
          <h2 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '2rem' }}>Donation Details</h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h4 style={{ color: 'var(--primary-color)' }}>Bank Name</h4>
              <p style={{ fontSize: '1.1rem' }}>State Bank of India (Example)</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary-color)' }}>Account Name</h4>
              <p style={{ fontSize: '1.1rem' }}>Helpful Dialysis Centre</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary-color)' }}>Account Number</h4>
              <p style={{ fontSize: '1.1rem' }}>XXXX XXXX XXXX 1234</p>
            </div>
            <div>
              <h4 style={{ color: 'var(--primary-color)' }}>IFSC Code</h4>
              <p style={{ fontSize: '1.1rem' }}>SBIN000XXXX</p>
            </div>
          </div>

          <div style={{ marginTop: '3rem', background: 'var(--accent-light)', padding: '2rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
            <h3 style={{ color: 'var(--accent-dark)', marginBottom: '1rem' }}>Scan to Donate</h3>
            <p>You can also donate using UPI / QR code</p>
            <div style={{ width: '200px', height: '200px', background: 'white', margin: '1.5rem auto', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
              <span style={{ color: 'var(--text-muted)' }}>[QR Code Placeholder]</span>
            </div>
            <p><strong>UPI ID:</strong> helpfuldialysis@upi</p>
          </div>
        </div>
      </div>
    </div>
  );
}
