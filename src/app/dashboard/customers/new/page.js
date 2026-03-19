import styles from '../../page.module.css';
import Link from 'next/link';

export default function AddCustomerPage() {
  return (
    <div className="animate-fade-in">
      <div style={{marginBottom: '1.5rem'}}>
        <Link href="/dashboard/customers" style={{color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none'}}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Customers
        </Link>
      </div>
      
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Add New Customer</h1>
          <p className={styles.subtitle}>Enter the details of your new client.</p>
        </div>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem', maxWidth: '800px'}}>
        <form style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
          
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem'}}>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>First Name</label>
              <input type="text" placeholder="John" required style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none'}} />
            </div>
            <div>
              <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Last Name</label>
              <input type="text" placeholder="Doe" required style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none'}} />
            </div>
          </div>

          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Email Address</label>
            <input type="email" placeholder="john.doe@example.com" required style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none'}} />
          </div>

          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Company</label>
            <input type="text" placeholder="Globex Corp" required style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none'}} />
          </div>

          <div style={{display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)'}}>
            <Link href="/dashboard/customers" style={{padding: '0.875rem 1.5rem', borderRadius: 'var(--radius-md)', color: '#fff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500'}}>
              Cancel
            </Link>
            <Link href="/dashboard/customers" className={styles.primaryBtn} style={{textDecoration: 'none'}}>
              Add Customer
            </Link>
          </div>

        </form>
      </div>
    </div>
  )
}
