import styles from '../page.module.css';
import Link from 'next/link';

export default function NewProjectPage() {
  return (
    <div className="animate-fade-in">
      <div style={{marginBottom: '1.5rem'}}>
        <Link href="/dashboard" style={{color: 'var(--text-secondary)', fontSize: '0.875rem', display: 'inline-flex', alignItems: 'center', gap: '0.25rem', textDecoration: 'none'}}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to Dashboard
        </Link>
      </div>
      
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Create New Project</h1>
          <p className={styles.subtitle}>Set up a new workspace for your team.</p>
        </div>
      </div>

      <div className={`glass ${styles.chartCard}`} style={{marginTop: '2rem', maxWidth: '800px'}}>
        <form style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
          
          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Project Name</label>
            <input type="text" placeholder="e.g. Website Redesign" autoFocus required style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none', transition: 'border 0.2s'}} />
          </div>

          <div>
            <label style={{display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Description (Optional)</label>
            <textarea placeholder="What is this project about?" rows="4" style={{width: '100%', padding: '0.875rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontSize: '1rem', outline: 'none', resize: 'vertical'}}></textarea>
          </div>
          
          <div>
            <label style={{display: 'block', marginBottom: '0.75rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: '500'}}>Visibility</label>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <label style={{display: 'flex', gap: '1rem', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--primary)', background: 'rgba(92, 98, 236, 0.1)', cursor: 'pointer'}}>
                <input type="radio" name="visibility" value="public" defaultChecked style={{marginTop: '0.25rem', accentColor: 'var(--primary)'}} />
                <div>
                  <div style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>Public</div>
                  <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Anyone in your workspace can view and join this project.</div>
                </div>
              </label>
              
              <label style={{display: 'flex', gap: '1rem', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', cursor: 'pointer'}}>
                <input type="radio" name="visibility" value="private" style={{marginTop: '0.25rem', accentColor: 'var(--primary)'}} />
                <div>
                  <div style={{color: '#fff', fontWeight: '500', marginBottom: '0.25rem'}}>Private</div>
                  <div style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Only invited members can view this project.</div>
                </div>
              </label>
            </div>
          </div>

          <div style={{display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.05)'}}>
            <Link href="/dashboard" style={{padding: '0.875rem 1.5rem', borderRadius: 'var(--radius-md)', color: '#fff', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500'}}>
              Cancel
            </Link>
            <Link href="/dashboard" className={styles.primaryBtn} style={{textDecoration: 'none'}}>
              Create Project
            </Link>
          </div>

        </form>
      </div>
    </div>
  )
}
