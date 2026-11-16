import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import styles from "./WritingArticle.module.css";

export default function WritingArticle({ category, title, description, brief, toc, children, nextArticle }) {
  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <div className={`container ${styles.headerInner}`}>
          <Link href="/writing" className={styles.back}><ArrowLeft size={16} /> Writing Portfolio</Link>
          <p className={styles.category}>{category} / ORIGINAL SAMPLE</p>
          <h1>{title}</h1>
          <p className={styles.description}>{description}</p>
        </div>
      </header>
      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar}>
          <p>CONTENTS</p>
          <ol>{toc.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}</ol>
        </aside>
        <div className={styles.main}>
          <dl className={styles.brief}>
            <div><dt>想定読者</dt><dd>{brief.reader}</dd></div>
            <div><dt>想定検索キーワード</dt><dd>{brief.keyword}</dd></div>
            <div><dt>記事の目的</dt><dd>{brief.purpose}</dd></div>
            <div><dt>制作範囲</dt><dd>自主制作（構成・リサーチ・執筆）</dd></div>
          </dl>
          <p className={styles.sampleNotice}>本記事は、文章力とSEO記事の設計意図をご確認いただくために自主制作したポートフォリオ用のオリジナルサンプルです。</p>
          <div className={styles.body}>{children}</div>
          <footer className={styles.articleFooter}>
            <p>OTHER WRITING SAMPLE</p>
            <Link href={nextArticle.href}><span>{nextArticle.category}</span><strong>{nextArticle.title}</strong><ArrowUpRight /></Link>
            <Link href="/writing" className={styles.backBottom}><ArrowLeft size={16} /> Writing Portfolioへ戻る</Link>
          </footer>
        </div>
      </div>
    </article>
  );
}
