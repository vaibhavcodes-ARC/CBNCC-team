import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './TeamCarousel.module.css';

export default function TeamCarousel({ members }) {
  const [scrollX, setScrollX] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  
  const cardWidth = isMobile ? 280 : 350;
  const gap = isMobile ? 16 : 24;
  const cardWithGap = cardWidth + gap;
  const totalWidth = members.length * cardWithGap;

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const animationDuration = (totalWidth * 50) / 100; // Adjust speed based on total width
    const animation = setInterval(() => {
      setScrollX((prev) => {
        const newX = prev - 2;
        if (Math.abs(newX) >= totalWidth) {
          return 0;
        }
        return newX;
      });
    }, 50);

    return () => clearInterval(animation);
  }, [totalWidth]);

  const doubledMembers = [...members, ...members];

  return (
    <div className={styles.carouselContainer}>
      <div className={styles.carouselWrapper}>
        <motion.div
          className={styles.carouselTrack}
          style={{ x: scrollX }}
          transition={{ type: 'linear', duration: 0 }}
        >
          {doubledMembers.map((member, index) => (
            <div
              key={`${member.id}-${index}`}
              className={styles.carouselCard}
              style={{ minWidth: cardWidth, marginRight: gap }}
            >
              <div className={styles.cardImage}>
                <img
                  src={member.photo}
                  alt={member.name}
                  loading="lazy"
                  onError={(e) => {
                    e.target.src = `https://api.placeholder.com/${cardWidth}x${cardWidth}?text=${member.name.split(' ')[0]}`;
                  }}
                />
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardName}>{member.name}</h3>
                <p className={styles.cardRole}>{member.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
