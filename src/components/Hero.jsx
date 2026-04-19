import React from 'react'
import { motion } from 'framer-motion'
import styles from './Hero.module.css'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const stats = [
  { num: 'Day 1', label: 'Still Hungry' },
  { num: '100%', label: 'Skin in the Game' },
  { num: '0', label: 'Compromises' },
  { num: '∞', label: 'Ambition' },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} aria-hidden />
      <div className={styles.glow} aria-hidden />

      <motion.div
        className={styles.content}
        variants={container}
        initial="hidden"
        animate="show"
      >
       

        <motion.h1 className={styles.h1} variants={fadeUp}>
          We Build Digital<br />
          Things That{' '}
          <em className={styles.italic}>Actually</em>
          <br />
          Work.
        </motion.h1>

        <motion.p className={styles.sub} variants={fadeUp}>
          No smoke. No mirrors. Just obsessive builders who believe the internet
          deserves better design, sharper strategy, and brands worth remembering.
        </motion.p>

        <motion.div className={styles.btns} variants={fadeUp}>
          <button className={styles.btnPrimary} onClick={() => scrollToSection('services')}>
            Explore Services →
          </button>
          <button className={styles.btnSecondary} onClick={() => scrollToSection('contact')}>
            Start a Project
          </button>
        </motion.div>

        <motion.div className={styles.statsBar} variants={fadeUp}>
          {stats.map(({ num, label }, i) => (
            <div key={label} className={`${styles.stat} ${i > 0 ? styles.statBorder : ''}`}>
              <div className={styles.statNum}>{num}</div>
              <div className={styles.statLabel}>{label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
