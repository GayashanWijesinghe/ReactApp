import styles from '../page.module.css';

export default function SettingsPage() {
  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Manage your account preferences and configurations.</p>
        </div>
        <button className={styles.primaryBtn} style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem'}}>
          Save Changes
        </button>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: '2rem', maxWidth: '600px'}}>
          
          <div>
            <h3 style={{fontSize: '1.1rem', marginBottom: '1rem', color: '#fff'}}>Profile Information</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <div>
                <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Name</label>
                <input type="text" defaultValue="Admin User" style={{width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.95rem'}} />
              </div>
              <div>
                <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Email Address</label>
                <input type="email" defaultValue="admin@example.com" style={{width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '0.95rem'}} />
              </div>
            </div>
          </div>

          <hr style={{borderColor: 'rgba(255,255,255,0.05)', borderStyle: 'solid', borderWidth: '1px 0 0 0'}} />

          <div>
            <h3 style={{fontSize: '1.1rem', marginBottom: '1rem', color: '#fff'}}>Notifications</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <label style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer'}}>
                <input type="checkbox" defaultChecked style={{width: '18px', height: '18px', accentColor: 'var(--primary)'}} />
                <span>Email me when a new project is created</span>
              </label>
              <label style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer'}}>
                <input type="checkbox" defaultChecked style={{width: '18px', height: '18px', accentColor: 'var(--primary)'}} />
                <span>Email me with weekly performance reports</span>
              </label>
              <label style={{display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer'}}>
                <input type="checkbox" style={{width: '18px', height: '18px', accentColor: 'var(--primary)'}} />
                <span>Notify me about new feature releases</span>
              </label>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
