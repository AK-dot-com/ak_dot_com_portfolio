import styles from "./IconFeatureCard.module.css";

export default function IconFeatureCard({ icon: Icon, title, description }) {
  return (
    <div className={styles.card}>
      <div className={styles.iconWrap}>
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
