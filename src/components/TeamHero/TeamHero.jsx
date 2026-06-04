import { motion } from 'framer-motion';
import styles from './TeamHero.module.css';

export default function TeamHero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      className={styles.hero}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className={styles.heroContent}>
        <motion.h1 variants={itemVariants} className={styles.heroTitle}>
          MEET OUR TEAM
        </motion.h1>
        <motion.p variants={itemVariants} className={styles.heroSubtitle}>
          Backbone of This Club
        </motion.p>
      </div>
    </motion.section>
  );
}
