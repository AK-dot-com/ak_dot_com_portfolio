import Image from "next/image";
import Link from "next/link";
import styles from "./WorkCard.module.css";

export default function WorkCard({ work }) {
  const { slug, title, category, description, tech, image } = work;

  return (
    <Link href={`/works/${slug}`} className={styles.card}>
      <div className={styles.thumbnail}>
        <Image
          src={image}
          alt={`${title}のサムネイル`}
          fill
          sizes="(max-width: 640px) 100vw, 360px"
        />
      </div>
      <div className={styles.body}>
        <p className={styles.category}>{category}</p>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <ul className={styles.techList}>
          {tech.map((item) => (
            <li key={item} className={styles.techItem}>
              {item}
            </li>
          ))}
        </ul>
        <span className={styles.more}>詳細を見る →</span>
      </div>
    </Link>
  );
}
