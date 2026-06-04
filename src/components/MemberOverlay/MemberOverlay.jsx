import { motion, AnimatePresence } from 'framer-motion';
import styles from './MemberOverlay.module.css';

export default function MemberOverlay({ member, isOpen, onClose }) {
  const overlayVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.3 },
    },
    exit: { opacity: 0, transition: { duration: 0.3 } },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
    exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className={styles.overlayBackdrop}
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <motion.div
            className={styles.overlayContent}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.overlayImage}>
              <img src={member.photo} alt={member.name} loading="lazy" />
            </div>
            <div className={styles.overlayText}>
              <h3 className={styles.overlayName}>{member.name}</h3>
              <p className={styles.overlayRole}>{member.role}</p>
              <p className={styles.overlayDetails}>
                {member.course} • {member.batch}
              </p>
              
              <div className={styles.bioSection}>
                <p className={styles.bio}>{member.bio}</p>
              </div>

              <div className={styles.quoteSection}>
                <p className={styles.quote}>"{member.quote}"</p>
              </div>

              <button className={styles.closeButton} onClick={onClose}>
                ✕
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
