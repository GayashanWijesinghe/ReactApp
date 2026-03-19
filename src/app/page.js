import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logoMark}></div>
          <h2>Skyline</h2>
        </div>
        <nav>
          <Link href="/login" className={styles.loginBtn}>Sign In</Link>
        </nav>
      </header>

      <main className={styles.main}>
        <div className={`animate-fade-in ${styles.hero}`}>
          <h1 className={styles.title}>
            The future of <span className={styles.highlight}>project management</span> is here.
          </h1>
          <p className={styles.subtitle}>
            Streamline your workflow, track your revenue, and manage your team with Skyline. Built for modern teams who demand excellence.
          </p>
          <div className={styles.ctas}>
            <Link href="/login" className={styles.primaryBtn}>
              Get Started Free
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={styles.icon}><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </Link>
            <a href="#features" className={styles.secondaryBtn}>
              View Features
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className={styles.blob1}></div>
        <div className={styles.blob2}></div>
      </main>
    </div>
  );
}
