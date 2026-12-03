import Link from "next/link";
import { notFound } from "next/navigation";
import { works, getWorkBySlug } from "@/data/works";
import WorkImageLightbox from "@/components/WorkImageLightbox";
import styles from "./page.module.css";

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return {};

  return {
    title: work.title,
    description: work.description,
  };
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);

  if (!work) {
    notFound();
  }

  const { title, category, overview, tech, image, github, demo, role, highlights, demoLabel } = work;

  return (
    <article className={`section ${styles.section}`}>
      <div className="container">
        <Link href="/works" className={styles.back}>
          ← 実績一覧に戻る
        </Link>

        <div className={styles.layout}>
          {image && (
            <div className={styles.imageCol}>
              <WorkImageLightbox src={image} alt={`${title}のスクリーンショット`} aspectRatio={work.imageAspectRatio} />
            </div>
          )}

          <div className={styles.contentCol}>
            <div>
              <p className={styles.category}>{category}</p>
              <h1 className={styles.title}>{title}</h1>
            </div>

            <div>
              <h2 className={styles.sectionHeading}>概要</h2>
              <p className={styles.overviewText}>{overview}</p>
            </div>

            {role && (
              <div>
                <h2 className={styles.sectionHeading}>担当範囲</h2>
                <p className={styles.overviewText}>{role}</p>
              </div>
            )}

            {highlights?.length > 0 && (
              <div>
                <h2 className={styles.sectionHeading}>実装のポイント</h2>
                <ul className={styles.highlights}>
                  {highlights.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            )}

            <div className={styles.techBlock}>
              <h2 className={styles.sectionHeading}>使用技術</h2>
              <ul className={styles.techList}>
                {tech.map((item) => (
                  <li key={item} className={styles.techItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {(github || demo) && (
              <div className={styles.links}>
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButtonPrimary}
                  >
                    {demoLabel || "Demoを見る"}
                  </a>
                )}
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.linkButtonSecondary}
                  >
                    GitHubを見る
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
