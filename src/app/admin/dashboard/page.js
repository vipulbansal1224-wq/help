'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import styles from '../admin.module.css';

const SECTIONS = [
  { key: 'navbar', label: '🔗 Navbar' },
  { key: 'footer', label: '📋 Footer' },
  { key: 'home', label: '🏠 Home Page' },
  { key: 'about', label: 'ℹ️ About Us' },
  { key: 'dialysisSewa', label: '💉 Dialysis Sewa' },
  { key: 'donate', label: '💰 Donate Page' },
  { key: 'contact', label: '📞 Contact Page' },
];

export default function AdminDashboard() {
  const [content, setContent] = useState(null);
  const [activeSection, setActiveSection] = useState('home');
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState(''); // 'success' | 'error' | ''
  const router = useRouter();

  useEffect(() => {
    fetch('/api/content')
      .then((r) => {
        if (r.status === 401) { router.push('/admin'); return null; }
        return r.json();
      })
      .then((data) => data && setContent(data));
  }, [router]);

  const handleChange = (section, field, value) => {
    setContent((prev) => ({
      ...prev,
      [section]: { ...prev[section], [field]: value },
    }));
  };

  const handleNestedChange = (section, arrayField, index, field, value) => {
    setContent((prev) => {
      const arr = [...prev[section][arrayField]];
      arr[index] = { ...arr[index], [field]: value };
      return { ...prev, [section]: { ...prev[section], [arrayField]: arr } };
    });
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveStatus('');
    const res = await fetch('/api/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(content),
    });
    setSaving(false);
    if (res.ok) {
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } else {
      setSaveStatus('error');
    }
  };

  const handleLogout = async () => {
    document.cookie = 'admin_auth=; Max-Age=0; path=/';
    router.push('/admin');
  };

  if (!content) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f0f4f8' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⏳</div>
          <p style={{ color: 'var(--text-muted)' }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboardPage}>
      <div className={styles.dashboardHeader}>
        <h1>🛠️ Admin Dashboard — Helpful Dialysis Centre</h1>
        <button className={styles.logoutBtn} onClick={handleLogout}>Logout</button>
      </div>

      <div className={styles.dashboardBody}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarTitle}>Sections</div>
          {SECTIONS.map((s) => (
            <button
              key={s.key}
              className={`${styles.sidebarBtn} ${activeSection === s.key ? styles.active : ''}`}
              onClick={() => setActiveSection(s.key)}
            >
              {s.label}
            </button>
          ))}
        </aside>

        {/* Main Editor Area */}
        <div className={styles.mainContent}>

          {/* NAVBAR */}
          {activeSection === 'navbar' && (
            <div className={styles.sectionCard}>
              <h2>🔗 Navbar Settings</h2>
              <div className={styles.fieldGrid}>
                <div className={styles.fieldGroup}>
                  <label>Brand Name</label>
                  <input value={content.navbar.brandName} onChange={(e) => handleChange('navbar','brandName',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>CTA Button Label</label>
                  <input value={content.navbar.ctaLabel} onChange={(e) => handleChange('navbar','ctaLabel',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>CTA Button Link</label>
                  <input value={content.navbar.ctaHref} onChange={(e) => handleChange('navbar','ctaHref',e.target.value)} />
                </div>
              </div>
              <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>Nav Links</h3>
              {content.navbar.links.map((link, i) => (
                <div key={i} className={styles.serviceItem}>
                  <h4>Link #{i + 1}</h4>
                  <div className={styles.fieldGrid}>
                    <div className={styles.fieldGroup}>
                      <label>Label</label>
                      <input value={link.label} onChange={(e) => handleNestedChange('navbar','links',i,'label',e.target.value)} />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label>URL</label>
                      <input value={link.href} onChange={(e) => handleNestedChange('navbar','links',i,'href',e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FOOTER */}
          {activeSection === 'footer' && (
            <div className={styles.sectionCard}>
              <h2>📋 Footer Settings</h2>
              <div className={styles.fieldGrid}>
                <div className={styles.fieldGroup}>
                  <label>Brand Name</label>
                  <input value={content.footer.brandName} onChange={(e) => handleChange('footer','brandName',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Phone Number</label>
                  <input value={content.footer.phone} onChange={(e) => handleChange('footer','phone',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Email Address</label>
                  <input type="email" value={content.footer.email} onChange={(e) => handleChange('footer','email',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Facebook Link</label>
                  <input value={content.footer.facebook} onChange={(e) => handleChange('footer','facebook',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Instagram Link</label>
                  <input value={content.footer.instagram} onChange={(e) => handleChange('footer','instagram',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Address</label>
                  <input value={content.footer.address} onChange={(e) => handleChange('footer','address',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Description</label>
                  <textarea rows={3} value={content.footer.description} onChange={(e) => handleChange('footer','description',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Copyright Text</label>
                  <input value={content.footer.copyright} onChange={(e) => handleChange('footer','copyright',e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* HOME */}
          {activeSection === 'home' && (
            <>
              <div className={styles.sectionCard}>
                <h2>🏠 Hero Section</h2>
                <div className={styles.fieldGrid}>
                  <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                    <label>Hero Heading</label>
                    <input value={content.home.heroHeading} onChange={(e) => handleChange('home','heroHeading',e.target.value)} />
                  </div>
                  <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                    <label>Hero Sub-text</label>
                    <textarea rows={4} value={content.home.heroSubtext} onChange={(e) => handleChange('home','heroSubtext',e.target.value)} />
                  </div>
                  <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                    <label>Hero Background Image URL</label>
                    <input value={content.home.heroImage} onChange={(e) => handleChange('home','heroImage',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>CTA Button 1 Label</label>
                    <input value={content.home.heroCta1Label} onChange={(e) => handleChange('home','heroCta1Label',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>CTA Button 1 Link</label>
                    <input value={content.home.heroCta1Href} onChange={(e) => handleChange('home','heroCta1Href',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>CTA Button 2 Label</label>
                    <input value={content.home.heroCta2Label} onChange={(e) => handleChange('home','heroCta2Label',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>CTA Button 2 Link</label>
                    <input value={content.home.heroCta2Href} onChange={(e) => handleChange('home','heroCta2Href',e.target.value)} />
                  </div>
                </div>
              </div>
              <div className={styles.sectionCard}>
                <h2>🏠 Services Section</h2>
                <div className={styles.fieldGrid}>
                  <div className={styles.fieldGroup}>
                    <label>Section Heading</label>
                    <input value={content.home.servicesHeading} onChange={(e) => handleChange('home','servicesHeading',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>Section Subtext</label>
                    <input value={content.home.servicesSubtext} onChange={(e) => handleChange('home','servicesSubtext',e.target.value)} />
                  </div>
                </div>
                <h3 style={{ margin: '1.5rem 0 1rem', color: 'var(--primary-color)' }}>Service Cards</h3>
                {content.home.services.map((svc, i) => (
                  <div key={i} className={styles.serviceItem}>
                    <h4>Card #{i + 1}</h4>
                    <div className={styles.fieldGrid}>
                      <div className={styles.fieldGroup}>
                        <label>Title</label>
                        <input value={svc.title} onChange={(e) => handleNestedChange('home','services',i,'title',e.target.value)} />
                      </div>
                      <div className={styles.fieldGroup}>
                        <label>Description</label>
                        <textarea rows={2} value={svc.desc} onChange={(e) => handleNestedChange('home','services',i,'desc',e.target.value)} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className={styles.sectionCard}>
                <h2>🏠 Bottom CTA Section</h2>
                <div className={styles.fieldGrid}>
                  <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                    <label>Heading</label>
                    <input value={content.home.ctaHeading} onChange={(e) => handleChange('home','ctaHeading',e.target.value)} />
                  </div>
                  <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                    <label>Paragraph Text</label>
                    <textarea rows={3} value={content.home.ctaText} onChange={(e) => handleChange('home','ctaText',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>Button Label</label>
                    <input value={content.home.ctaBtnLabel} onChange={(e) => handleChange('home','ctaBtnLabel',e.target.value)} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label>Button Link</label>
                    <input value={content.home.ctaBtnHref} onChange={(e) => handleChange('home','ctaBtnHref',e.target.value)} />
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ABOUT */}
          {activeSection === 'about' && (
            <div className={styles.sectionCard}>
              <h2>ℹ️ About Us Page</h2>
              <div className={styles.fieldGrid}>
                <div className={styles.fieldGroup}>
                  <label>Page Heading</label>
                  <input value={content.about.heading} onChange={(e) => handleChange('about','heading',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Paragraph 1</label>
                  <textarea rows={3} value={content.about.para1} onChange={(e) => handleChange('about','para1',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Paragraph 2</label>
                  <textarea rows={4} value={content.about.para2} onChange={(e) => handleChange('about','para2',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Vision Heading</label>
                  <input value={content.about.visionHeading} onChange={(e) => handleChange('about','visionHeading',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Vision Text</label>
                  <textarea rows={2} value={content.about.visionText} onChange={(e) => handleChange('about','visionText',e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* DIALYSIS SEWA */}
          {activeSection === 'dialysisSewa' && (
            <div className={styles.sectionCard}>
              <h2>💉 Dialysis Sewa Page</h2>
              <div className={styles.fieldGrid}>
                <div className={styles.fieldGroup}>
                  <label>Page Heading</label>
                  <input value={content.dialysisSewa.heading} onChange={(e) => handleChange('dialysisSewa','heading',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Intro Text</label>
                  <textarea rows={3} value={content.dialysisSewa.intro} onChange={(e) => handleChange('dialysisSewa','intro',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Help Section Heading</label>
                  <input value={content.dialysisSewa.helpHeading} onChange={(e) => handleChange('dialysisSewa','helpHeading',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Help Section Text</label>
                  <textarea rows={2} value={content.dialysisSewa.helpText} onChange={(e) => handleChange('dialysisSewa','helpText',e.target.value)} />
                </div>
              </div>
              <h3 style={{ margin: '1.5rem 0 1rem', color: 'var(--primary-color)' }}>Service Items</h3>
              {content.dialysisSewa.services.map((svc, i) => (
                <div key={i} className={styles.serviceItem}>
                  <h4>Item #{i + 1}</h4>
                  <div className={styles.fieldGrid}>
                    <div className={styles.fieldGroup}>
                      <label>Label</label>
                      <input value={svc.label} onChange={(e) => handleNestedChange('dialysisSewa','services',i,'label',e.target.value)} />
                    </div>
                    <div className={styles.fieldGroup}>
                      <label>Description</label>
                      <input value={svc.desc} onChange={(e) => handleNestedChange('dialysisSewa','services',i,'desc',e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* DONATE */}
          {activeSection === 'donate' && (
            <div className={styles.sectionCard}>
              <h2>💰 Donate Page</h2>
              <div className={styles.fieldGrid}>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Page Heading</label>
                  <input value={content.donate.heading} onChange={(e) => handleChange('donate','heading',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Sub Text</label>
                  <textarea rows={2} value={content.donate.subtext} onChange={(e) => handleChange('donate','subtext',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Bank Name</label>
                  <input value={content.donate.bankName} onChange={(e) => handleChange('donate','bankName',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Account Name</label>
                  <input value={content.donate.accountName} onChange={(e) => handleChange('donate','accountName',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Account Number</label>
                  <input value={content.donate.accountNumber} onChange={(e) => handleChange('donate','accountNumber',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>IFSC Code</label>
                  <input value={content.donate.ifscCode} onChange={(e) => handleChange('donate','ifscCode',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>UPI ID</label>
                  <input value={content.donate.upiId} onChange={(e) => handleChange('donate','upiId',e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* CONTACT */}
          {activeSection === 'contact' && (
            <div className={styles.sectionCard}>
              <h2>📞 Contact Page</h2>
              <div className={styles.fieldGrid}>
                <div className={styles.fieldGroup}>
                  <label>Page Heading</label>
                  <input value={content.contact.heading} onChange={(e) => handleChange('contact','heading',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Phone Number</label>
                  <input value={content.contact.phone} onChange={(e) => handleChange('contact','phone',e.target.value)} />
                </div>
                <div className={styles.fieldGroup}>
                  <label>Email Address</label>
                  <input type="email" value={content.contact.email} onChange={(e) => handleChange('contact','email',e.target.value)} />
                </div>
                <div className={`${styles.fieldGroup} ${styles.fieldGroupFull}`}>
                  <label>Address</label>
                  <input value={content.contact.address} onChange={(e) => handleChange('contact','address',e.target.value)} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Save Bar */}
      <div className={styles.saveBar}>
        <span>
          {saveStatus === 'success' && <span className={styles.successMsg}>✅ Changes saved successfully!</span>}
          {saveStatus === 'error' && <span className={styles.errorMsg}>❌ Error saving. Please try again.</span>}
          {!saveStatus && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Editing: <strong>{SECTIONS.find(s=>s.key===activeSection)?.label}</strong></span>}
        </span>
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          {saving ? '⏳ Saving...' : '💾 Save Changes'}
        </button>
      </div>
    </div>
  );
}
