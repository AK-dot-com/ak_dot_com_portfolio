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
          eyebrow="Works"
          title="制作実績"
          description="これまでに手掛けたWeb制作・開発の実績です。"
        />
        <div className={styles.grid}>
          {works.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </div>
      </div>
    </section>
  );
}
