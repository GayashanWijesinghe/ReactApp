import { login } from '@/actions/auth'
import Link from 'next/link'
import styles from './login.module.css'

export default function LoginPage() {
  return (
    <div className={styles.container}>
      <div className={`glass ${styles.authCard} animate-fade-in`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <div className={styles.logoMark}></div>
            <h2>Skyline App</h2>
          </div>
          <p>Sign in to your account</p>
        </div>

        <form action={login} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              placeholder="you@example.com"
              required 
            />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              placeholder="••••••••"
              required 
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Sign In
          </button>
        </form>

        <div className={styles.footer}>
          <p>Don't have an account? <Link href="/register">Create one</Link></p>
        </div>
      </div>
      
      {/* Decorative background elements for premium feel */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
    </div>
  )
}
