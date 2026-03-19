import styles from '../page.module.css';
import Link from 'next/link';

export default function CustomersPage() {
  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Customers</h1>
          <p className={styles.subtitle}>Manage your customer relationships and view their activity.</p>
        </div>
        <Link href="/dashboard/customers/new" className={styles.primaryBtn} style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none'}}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          Add Customer
        </Link>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem'}}>
        <div className={styles.cardHeader} style={{borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem'}}>
          <h3 className={styles.cardTitle}>Recent Customers</h3>
        </div>
        
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse', textAlign: 'left'}}>
            <thead>
              <tr style={{color: 'var(--text-secondary)', borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
                <th style={{padding: '1rem'}}>Name</th>
                <th style={{padding: '1rem'}}>Company</th>
                <th style={{padding: '1rem'}}>Status</th>
                <th style={{padding: '1rem'}}>Joined</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding: '1rem'}}>Sarah Jenkins</td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Acme Corp</td>
                <td style={{padding: '1rem'}}><span className={`${styles.statPill} ${styles.positive}`}>Active</span></td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Oct 24, 2023</td>
              </tr>
              <tr style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding: '1rem'}}>Michael Chen</td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Globex</td>
                <td style={{padding: '1rem'}}><span className={`${styles.statPill} ${styles.positive}`}>Active</span></td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Oct 22, 2023</td>
              </tr>
              <tr style={{borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
                <td style={{padding: '1rem'}}>Emma Watson</td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Soylent</td>
                <td style={{padding: '1rem'}}><span className={`${styles.statPill} ${styles.negative}`}>Churned</span></td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Sep 15, 2023</td>
              </tr>
              <tr>
                <td style={{padding: '1rem'}}>David Kim</td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Initech</td>
                <td style={{padding: '1rem'}}><span className={`${styles.statPill} ${styles.positive}`}>Active</span></td>
                <td style={{padding: '1rem', color: 'var(--text-secondary)'}}>Aug 01, 2023</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
