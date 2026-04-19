import React from 'react'
import { motion } from 'framer-motion'
import styles from './FounderNote.module.css'

export default function FounderNote() {
  return (
    <section className={styles.section}>
      <motion.div
        className={styles.inner}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className={styles.emblem}>✦</div>
        <blockquote className={styles.quote}>
          "We started this agency because we were tired of watching great ideas
          get buried under average execution. We're not here to be the biggest
          — we're here to be the one that{' '}
          <span className={styles.accent}>actually changes things</span>{' '}
          for the brands we work with."
        </blockquote>
        <p className={styles.by}>The Founding Team</p>
        <p className={styles.sub}>Builders. Thinkers. Your biggest supporters.</p>
      </motion.div>
    </section>
  )
}
