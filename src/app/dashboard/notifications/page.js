import styles from '../page.module.css';

export default function NotificationsPage() {
  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Notifications</h1>
          <p className={styles.subtitle}>Stay updated with what's happening in your workspace.</p>
        </div>
        <button className={styles.secondaryBtn} style={{padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem'}}>
          Mark all as read
        </button>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem', padding: 0}}>
        
        <div style={{display: 'flex', flexDirection: 'column'}}>
          
          <div style={{display: 'flex', gap: '1rem', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)'}}>
            <div style={{width: '10px', height: '10px', borderRadius: '50%', background: 'var(--primary)', marginTop: '0.5rem', flexShrink: 0}}></div>
            <div>
              <p style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>New milestone achieved in <span style={{color: 'var(--primary)'}}>Website Redesign</span></p>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>Team members have completed the final design phase.</p>
              <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>2 minutes ago</span>
            </div>
          </div>

          <div style={{display: 'flex', gap: '1rem', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
            <div style={{width: '10px', height: '10px', borderRadius: '50%', background: 'transparent', marginTop: '0.5rem', flexShrink: 0}}></div>
            <div>
              <p style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>Payment Successful: $450.00</p>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>Invoice #INV-2023-441 has been settled.</p>
              <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>3 hours ago</span>
            </div>
          </div>

          <div style={{display: 'flex', gap: '1rem', padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
            <div style={{width: '10px', height: '10px', borderRadius: '50%', background: 'transparent', marginTop: '0.5rem', flexShrink: 0}}></div>
            <div>
              <p style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>Server <span style={{color: 'var(--warning)'}}>warning</span> reported in DB Cluster A</p>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>CPU usage exceeded 85% for more than 5 minutes.</p>
              <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>5 hours ago</span>
            </div>
          </div>

          <div style={{display: 'flex', gap: '1rem', padding: '1.5rem'}}>
            <div style={{width: '10px', height: '10px', borderRadius: '50%', background: 'transparent', marginTop: '0.5rem', flexShrink: 0}}></div>
            <div>
              <p style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>Sarah Jenkins accepted your invitation</p>
              <p style={{color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem'}}>They have been added as a Viewer in the Analytics project.</p>
              <span style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>1 day ago</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
