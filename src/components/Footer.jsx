import React from 'react'
import styles from './Footer.module.css'

const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const links = [
  { label: 'Home',     id: 'hero' },
  { label: 'Services', id: 'services' },
  { label: 'Process',  id: 'process' },
  { label: 'FAQ',      id: 'faq' },
  { label: 'Contact',  id: 'contact' },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logo} onClick={() => scrollToSection('hero')}>
        Xpress<span>Dev</span>
      </div>

      <nav className={styles.links}>
        {links.map(({ label, id }) => (
          <button key={id} className={styles.link} onClick={() => scrollToSection(id)}>
            {label}
          </button>
        ))}
      </nav>

      <p className={styles.copy}>© {new Date().getFullYear()} XpressDev. All rights reserved.</p>
    </footer>
  )
}
