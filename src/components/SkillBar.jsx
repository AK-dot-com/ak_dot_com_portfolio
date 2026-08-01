import styles from "./SkillBar.module.css";

export default function SkillBar({ label, level }) {
  return (
    <div className={styles.row}>
      <span className={styles.label}>{label}</span>
      <div
        className={styles.track}
        role="progressbar"
        aria-label={label}
        aria-valuenow={level}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <span className={styles.fill} style={{ width: `${level}%` }} />
      </div>
      <span className={styles.value}>{level}%</span>
    </div>
  );
}
