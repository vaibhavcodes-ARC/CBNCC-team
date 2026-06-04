import styles from './SectionTitle.module.css';

export default function SectionTitle({ title }) {
  return (
    <div className={styles.sectionTitle}>
      <h2>{title}</h2>
    </div>
  );
}
