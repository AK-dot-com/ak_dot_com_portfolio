import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./WorkCard.module.css";

export default function WorkCard({ work, index }) {
  const { slug, title, category, description, tech, image } = work;
  return (
    <Link href={`/works/${slug}`} className={styles.card}>
      {image && (
        <div className={styles.thumbnail}><Image src={image} alt={`${title}の画面`} fill sizes="(max-width: 640px) 100vw, 420px" /><span className={styles.view}>View project <ArrowUpRight size={17} /></span></div>
      )}
      <div className={styles.meta}><p>{String(index || 1).padStart(2, "0")} / {category}</p><ArrowUpRight size={18} /></div>
      <h3>{title}</h3><p className={styles.description}>{description}</p>
      <ul>{tech.slice(0, 4).map((item) => <li key={item}>{item}</li>)}</ul>
    </Link>
  );
}
