import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>AK<span>_dot_com</span></Link>
        <div className={styles.meta}><p>Web design &amp; development<br />Based in Japan</p><div><Link href="/works">Works</Link><Link href="/contact">Contact</Link><a href="https://github.com/AK-dot-com" target="_blank" rel="noreferrer">GitHub ↗</a></div></div>
        <div className={styles.bottom}><p>© {new Date().getFullYear()} AK_dot_com</p><a href="#top">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
