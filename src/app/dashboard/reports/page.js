import styles from '../page.module.css';

export default function ReportsPage() {
  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Reports</h1>
          <p className={styles.subtitle}>Detailed analytics and performance metrics.</p>
        </div>
        <button className={styles.secondaryBtn} style={{padding: '0.6rem 1.2rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.5rem'}}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
          Export CSV
        </button>
      </div>

      <div className={styles.statsGrid}>
        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Conversion Rate</span>
            <span className={`${styles.statPill} ${styles.positive}`}>+2.4%</span>
          </div>
          <div className={styles.statValue}>3.84%</div>
          <p className={styles.statDesc}>Compared to last 30 days</p>
        </div>

        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Bounce Rate</span>
            <span className={`${styles.statPill} ${styles.negative}`}>+0.8%</span>
          </div>
          <div className={styles.statValue}>42.3%</div>
          <p className={styles.statDesc}>Compared to last 30 days</p>
        </div>

        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Avg. Session</span>
            <span className={`${styles.statPill} ${styles.positive}`}>+12s</span>
          </div>
          <div className={styles.statValue}>2m 45s</div>
          <p className={styles.statDesc}>Compared to last 30 days</p>
        </div>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem'}}>
         <div className={styles.cardHeader}>
           <h3 className={styles.cardTitle}>Sales Velocity</h3>
         </div>
         <div className={styles.mockChart} style={{height: '250px'}}>
            {/* Mock Line Chart Visualization */}
            <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,80 L10,70 L20,75 L30,50 L40,65 L50,40 L60,45 L70,20 L80,30 L90,10 L100,15" fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M0,80 L10,70 L20,75 L30,50 L40,65 L50,40 L60,45 L70,20 L80,30 L90,10 L100,15 L100,100 L0,100 Z" fill="url(#gradient)" opacity="0.2"/>
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary)"/>
                  <stop offset="100%" stopColor="transparent"/>
                </linearGradient>
              </defs>
            </svg>
         </div>
      </div>
    </div>
  )
}
