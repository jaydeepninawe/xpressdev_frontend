import React from 'react'
import { motion } from 'framer-motion'
import styles from './Process.module.css'

const steps = [
  { n: '01', label: 'Discover',     text: 'Deep-dive into your goals, users & market.' },
  { n: '02', label: 'Strategize',   text: 'Clear roadmap. No guesswork. No fluff.' },
  { n: '03', label: 'Design',       text: 'Visuals that stop scrolling & start converting.' },
  { n: '04', label: 'Build',        text: 'Fast, clean, scalable code. Nothing less.' },
  { n: '05', label: 'Launch & Grow',text: 'We don\'t disappear. We iterate with you.' },
]

export default function Process() {
  return (
    <section id="process" className={styles.section}>
      <div className="max-w">
        <span className="section-label section-label--muted">How We Work</span>
        <h2 className={`section-title ${styles.title}`}>
          From blank canvas to{' '}
          <em className={styles.em}>bold reality.</em>
        </h2>

        <motion.div
          className={styles.row}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {steps.map(({ n, label, text }, i) => (
            <div key={n} className={`${styles.step} ${i % 2 === 0 ? styles.stepLime : styles.stepDark}`}>
              <p className={styles.stepN}>Step {n}</p>
              <p className={styles.stepLabel}>{label}</p>
              <p className={styles.stepText}>{text}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
