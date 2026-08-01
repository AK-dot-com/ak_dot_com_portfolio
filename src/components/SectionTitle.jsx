import styles from "./SectionTitle.module.css";

export default function SectionTitle({ eyebrow, title, description, align = "left" }) {
  return (
    <div className={`${styles.wrapper} ${align === "center" ? styles.center : ""}`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 className={styles.title}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  );
}
