import React from 'react'
import styles from './Marquee.module.css'

const items = [
  'Pharma Softwares','Custom softwares',
  'Strategy', 'Branding', 'Web Design', 'Development',
  'AI Integration', 'SEO', 'UX Research', 'Growth',
]

export default function Marquee() {
  const doubled = [...items, ...items]

  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <React.Fragment key={i}>
            <span className={styles.item}>{item}</span>
            <span className={styles.sep}>✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}
