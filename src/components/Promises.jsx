import React from 'react'
import styles from './Promises.module.css'

const promises = [
  'Transparent pricing',
  'On-time delivery',
  'Weekly progress updates',
  'No scope creep',
  'Direct founder access',
  'Post-launch support',
  'Honest timelines',
  'Results-focused',
]

export default function Promises() {
  return (
    <div className={styles.wrap}>
      <p className={styles.label}>What you can always count on</p>
      <div className={styles.pills}>
        {promises.map((p) => (
          <div key={p} className={styles.pill}>
            <span className={styles.dot} />
            {p}
          </div>
        ))}
      </div>
    </div>
  )
}
