import styles from './page.module.css'
import { cookies } from 'next/headers'
import Link from 'next/link'
import { decrypt } from '@/lib/auth'

export default async function DashboardOverview() {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')?.value
  const session = await decrypt(sessionCookie)
  
  const userName = session?.user?.name || 'User'

  return (
    <div className="animate-fade-in">
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Welcome back, {userName}</h1>
          <p className={styles.subtitle}>Here is what's happening with your projects today.</p>
        </div>
        <Link href="/dashboard/new-project" className={styles.primaryBtn} style={{display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none'}}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          New Project
        </Link>
      </div>

      <div className={styles.statsGrid}>
        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Total Revenue</span>
            <span className={`${styles.statPill} ${styles.positive}`}>+14.5%</span>
          </div>
          <div className={styles.statValue}>$45,231.89</div>
          <p className={styles.statDesc}>Compared to last month</p>
        </div>

        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Active Users</span>
            <span className={`${styles.statPill} ${styles.positive}`}>+5.2%</span>
          </div>
          <div className={styles.statValue}>2,314</div>
          <p className={styles.statDesc}>Compared to last month</p>
        </div>

        <div className={`glass ${styles.statCard}`}>
          <div className={styles.statHeader}>
            <span className={styles.statTitle}>Active Subscriptions</span>
            <span className={`${styles.statPill} ${styles.negative}`}>-1.4%</span>
          </div>
          <div className={styles.statValue}>1,156</div>
          <p className={styles.statDesc}>Compared to last month</p>
        </div>
      </div>

      <div className={styles.chartsGrid}>
        <div className={`glass ${styles.chartCard} ${styles.colSpan2}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Activity Overview</h3>
          </div>
          <div className={styles.mockChart}>
             {/* Mock Chart Visualization using CSS */}
             <div className={styles.bars}>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '40%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '70%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '55%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '90%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '60%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '80%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '45%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '85%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '35%'}}></div></div>
               <div className={styles.barWrap}><div className={styles.bar} style={{height: '65%'}}></div></div>
             </div>
          </div>
        </div>

        <div className={`glass ${styles.chartCard}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Recent Activity</h3>
          </div>
          <div className={styles.activityFeed}>
            <div className={styles.activityItem}>
              <div className={styles.activityDot}></div>
              <div className={styles.activityContent}>
                <p>New user signed up</p>
                <span>2 minutes ago</span>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={`${styles.activityDot} ${styles.dotBlue}`}></div>
              <div className={styles.activityContent}>
                <p>Subscription upgraded</p>
                <span>1 hour ago</span>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={`${styles.activityDot} ${styles.dotGreen}`}></div>
              <div className={styles.activityContent}>
                <p>Payment processed</p>
                <span>3 hours ago</span>
              </div>
            </div>
            <div className={styles.activityItem}>
              <div className={`${styles.activityDot} ${styles.dotWarning}`}></div>
              <div className={styles.activityContent}>
                <p>Server overload warning</p>
                <span>5 hours ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
