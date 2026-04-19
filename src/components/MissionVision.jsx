import React from 'react'
import { motion } from 'framer-motion'
import styles from './MissionVision.module.css'

export default function MissionVision() {
  return (
    <section className={styles.section}>
      {/* Mission */}
      <motion.div
        className={styles.mission}
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className="section-label">Our Mission</span>
        <h2 className={`section-title ${styles.missionTitle}`}>
          Empower brands to{' '}
          <em className={styles.limeItalic}>own</em>{' '}
          their space online.
        </h2>
        <p className={styles.missionText}>
          Most agencies sell you a website. We sell you an outcome. Every strategy
          we write, every pixel we place, every line of code we ship — it's in
          service of one thing: making your brand impossible to ignore.
        </p>
        <blockquote className={styles.quote}>
          "We're not here to be the biggest agency. We're here to be the one
          you'll never forget working with."
        </blockquote>
      </motion.div>

      {/* Vision */}
      <motion.div
        className={styles.vision}
        initial={{ opacity: 0, x: 24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <span className="section-label section-label--muted">Our Vision</span>
        <h2 className={`section-title section-title--dark ${styles.visionTitle}`}>
          A world where{' '}
          <mark>ambition</mark>{' '}
          meets execution.
        </h2>
        <p className={styles.visionText}>
          We believe every ambitious founder deserves a digital partner who's as
          invested in their success as they are. Not a vendor. A team that shows
          up, thinks hard, and delivers work they'd put their name on.
        </p>
        <blockquote className={styles.quoteLight}>
          "The best time to build something great was yesterday. The second best
          time is right now."
        </blockquote>
      </motion.div>
    </section>
  )
}
