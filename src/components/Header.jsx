"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { label: "Works", href: "/#works" },
  { label: "Services", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Writing", href: "/writing" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} onClick={() => setOpen(false)}><span>AK</span><small>DOT COM</small></Link>
        <button className={styles.menuButton} aria-expanded={open} aria-controls="global-nav" onClick={() => setOpen(!open)}>{open ? "CLOSE" : "MENU"}</button>
        <nav id="global-nav" className={`${styles.nav} ${open ? styles.navOpen : ""}`} aria-label="グローバルナビゲーション">
          <ul>{NAV_ITEMS.map((item) => <li key={item.label}><Link href={item.href} className={pathname.startsWith("/writing") && item.href === "/writing" ? styles.active : ""} onClick={() => setOpen(false)}>{item.label}</Link></li>)}</ul>
          <Link href="/contact" className={`${styles.contact} ${pathname === "/contact" ? styles.active : ""}`} onClick={() => setOpen(false)}>Let&apos;s talk <span>↗</span></Link>
        </nav>
      </div>
    </header>
  );
}
