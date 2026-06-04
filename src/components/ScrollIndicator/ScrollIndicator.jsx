import styles from './ScrollIndicator.module.css';
import { motion } from 'framer-motion';

export default function ScrollIndicator() {
  return (
    <div className={styles.scrollIndicator}>
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className={styles.arrow}
      >
        ↓
      </motion.div>
    </div>
  );
}
