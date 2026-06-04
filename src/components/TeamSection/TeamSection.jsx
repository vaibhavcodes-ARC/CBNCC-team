import { motion } from 'framer-motion';
import SectionTitle from '../SectionTitle/SectionTitle';
import MemberCard from '../MemberCard/MemberCard';
import styles from './TeamSection.module.css';

export default function TeamSection({ title, members }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <motion.section
      className={styles.teamSection}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <SectionTitle title={title} />
      <motion.div className={styles.memberGrid}>
        {members.map((member, index) => (
          <MemberCard key={member.id} member={member} index={index} />
        ))}
      </motion.div>
    </motion.section>
  );
}
