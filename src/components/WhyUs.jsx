import React from 'react'
import { motion } from 'framer-motion'
import { FaCogs, FaChartLine, FaDraftingCompass, FaBrain } from 'react-icons/fa'
import styles from './WhyUs.module.css'

const features = [
  {
    icon: <FaCogs />,
    num: '01',
    title: 'Process Excellence',
    text: 'Structured sprints, documented decisions, zero ambiguity. You\'ll always know exactly where your project stands — and why.',
    lime: true,
  },
  {
    icon: <FaChartLine />,
    num: '02',
    title: 'Strategic Planning',
    text: 'We understand your market before we touch your brief. Strategy isn\'t a phase — it\'s the lens through which every decision is made.',
    lime: false,
  },
  {
    icon: <FaDraftingCompass />,
    num: '03',
    title: 'Experience Design',
    text: 'Interfaces that feel inevitable. We design for the person behind the screen — building trust one interaction at a time.',
    lime: false,
  },
  {
    icon: <FaBrain />,
    num: '04',
    title: 'AI-Powered Execution',
    text: 'AI is our co-pilot, not our replacement. We use it to move faster, think sharper, and build products that stay ahead of the curve.',
    lime: true,
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function WhyUs() {
  return (
    <section id="why" className={styles.section}>
      <div className="max-w">
        <div className={styles.header}>
          <div>
            <span className="section-label section-label--muted">Why Choose Us</span>
            <h2 className={`section-title section-title--dark`}>
              Fresh Agency.<br />
              <mark>Uncompromising</mark> Standards.
            </h2>
          </div>
          <p className={styles.desc}>
            We're new — and that's our edge. No legacy bloat, no outdated playbooks.
            Just sharp minds with everything to prove.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map(({ icon, num, title, text, lime }, i) => (
            <motion.div
              key={title}
              className={`${styles.card} ${lime ? styles.cardLime : styles.cardWhite}`}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
            >
              <span className={styles.cardNum}>{num}</span>
              <div className={`${styles.icon} ${lime ? styles.iconLime : styles.iconWhite}`}>
                {icon}
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
