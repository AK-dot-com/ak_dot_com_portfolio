import SectionTitle from "@/components/SectionTitle";
import WorkCard from "@/components/WorkCard";
import { works } from "@/data/works";
import styles from "./page.module.css";

export const metadata = {
  title: "Works",
  description: "Web制作・フロントエンド開発の制作実績一覧です。",
};

export default function WorksPage() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionTitle
          eyebrow="Selected Works"
          title="考え、つくり、改善したもの。"
          description="Webサイト制作、アプリケーション、UI改善。課題に対してどう向き合ったかをご紹介します。"
        />
        <div className={styles.grid}>
          {works.map((work, index) => (
            <WorkCard key={work.slug} work={work} index={index + 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
