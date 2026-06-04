import { useState } from 'react';
import { motion } from 'framer-motion';
import MemberOverlay from '../MemberOverlay/MemberOverlay';
import styles from './MemberCard.module.css';

export default function MemberCard({ member, index }) {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        delay: index * 0.05,
      },
    },
  };

  const hoverVariants = {
    initial: { scale: 1 },
    hover: { scale: 1.02 },
  };

  return (
    <>
      <motion.div
        className={styles.memberCard}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        variants={hoverVariants}
        onClick={() => setIsOverlayOpen(true)}
      >
        <div className={styles.cardImageWrapper}>
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            onError={(e) => {
              e.target.src = `https://api.placeholder.com/400x500?text=${member.name}`;
            }}
          />
        </div>
        <div className={styles.cardInfo}>
          <h3 className={styles.memberName}>{member.name}</h3>
          <p className={styles.memberRole}>{member.role}</p>
        </div>
      </motion.div>

      <MemberOverlay
        member={member}
        isOpen={isOverlayOpen}
        onClose={() => setIsOverlayOpen(false)}
      />
    </>
  );
}
