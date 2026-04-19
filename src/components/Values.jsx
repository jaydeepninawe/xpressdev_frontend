import React from 'react'
import { motion } from 'framer-motion'
import styles from './Values.module.css'

const values = [
  {
    n: '01',
    title: 'Radical Transparency',
    text: "No hidden costs. No inflated timelines. You'll always know where your money goes, what we're working on, and why.",
  },
  {
    n: '02',
    title: 'Craft Over Commodity',
    text: 'We refuse to ship average work. Every detail is intentional. Every interaction is considered. Mediocrity is not an option.',
  },
  {
    n: '03',
    title: 'Ownership Mindset',
    text: "We treat your brand as if it were ours — caring about outcomes, losing sleep over results, and celebrating your wins like our own.",
  },
  {
    n: '04',
    title: 'Permanent Curiosity',
    text: "The digital world never stops evolving — and neither do we. We obsess over what's next so you don't have to.",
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

export default function Values() {
  return (
    <section id="values" className={styles.section}>
      <div className="max-w">
        <div className={styles.header}>
          <div>
            <span className="section-label section-label--dark">What We Stand For</span>
            <h2 className="section-title">
              Values That Aren't<br />
              Just <em>Wall Art.</em>
            </h2>
          </div>
          <p className={styles.desc}>
            The rules we use to make every hard decision —<br />
            not just talking points for a pitch deck.
          </p>
        </div>

        <div className={styles.grid}>
          {values.map(({ n, title, text }, i) => (
            <motion.div
              key={n}
              className={styles.card}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeUp}
            >
              <div className={styles.num}>{n}</div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
