"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

// href が "/#id" のものはHomeページ内のセクションへのスクロール連動対象。
// 実ページ（Works/Contact）はpathnameで判定する。
const NAV_ITEMS = [
  { label: "Home", href: "/", sectionId: "hero" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Skills", href: "/#skills", sectionId: "skills" },
  { label: "Works", href: "/#works", sectionId: "works" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const sectionIds = NAV_ITEMS.map((item) => item.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  function isActive(item) {
    if (item.href.startsWith("/works")) {
      return pathname.startsWith("/works") || (pathname === "/" && activeSection === "works");
    }
    if (item.href === "/contact") {
      return pathname === "/contact" || (pathname === "/" && activeSection === "contact");
    }
    // Home / About / Skills：Homeページ内のスクロール連動
    return pathname === "/" && activeSection === item.sectionId;
  }

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>AK</span>
          <span className={styles.logoText}>_dot_com</span>
        </Link>

        <nav className={styles.nav} aria-label="グローバルナビゲーション">
          <ul className={styles.navList}>
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={`${styles.navLink} ${isActive(item) ? styles.navLinkActive : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
