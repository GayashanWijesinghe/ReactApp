import { login } from '@/actions/auth'
import styles from '../login/login.module.css'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className={styles.container}>
      <div className={`glass ${styles.authCard} animate-fade-in`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <div className={styles.logoMark}></div>
            <h2>Skyline App</h2>
          </div>
          <p>Create a new account</p>
        </div>

        <form action={login} className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="name">Full Name</label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              placeholder="Jane Doe"
              required 
            />
          </div>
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
              minLength={8}
            />
          </div>
          <button type="submit" className={styles.submitBtn}>
            Sign Up
          </button>
        </form>

        <div className={styles.footer}>
          <p>Already have an account? <Link href="/login">Sign in</Link></p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className={styles.blob1}></div>
      <div className={styles.blob2}></div>
    </div>
  )
}
