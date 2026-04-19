import React from 'react'
import { motion } from 'framer-motion'
import styles from './Services.module.css'

const services = [
  {
    num: '01',
    icon: '🎯',
    title: 'Customized Softwares',
    text: 'We design and build tailor-made software solutions that align perfectly with your business needs. From concept to deployment, our team ensures scalable, secure, and high-performing applications that help you streamline operations and drive growth.',
    tag: 'Software',
  },
  {
    num: '02',
    icon: '🎨',
    title: 'AI & Pharma Software Solutions',
    text: 'We build intelligent digital products that combine modern design, advanced AI capabilities, and strong web architecture. From optimizing your online presence with SEO to developing compliant pharma software, we deliver solutions that are both powerful and reliable.',
    tag: 'Ai and Softwares',
  },
  {
    num: '03',
    icon: '⚡',
    title: 'Professional Website Development',
    text: 'We build fast, responsive, and visually engaging websites tailored to your business goals. From simple business sites to complex web applications, our solutions ensure performance, scalability, and a seamless user experience.',
    tag: 'Websolutions',
  },
  {
    num: '04',
    icon: '🤖',
    title: 'AI Integration',
    text: 'ChatGPT, Claude, custom LLMs woven into your product. Automation that actually makes you money.',
    tag: 'Cutting Edge',
  },
  {
    num: '05',
    icon: '📊',
    title: 'SEO & Growth',
    text: 'Organic traffic strategies, technical audits, content engines. Growth you own — not rent.',
    tag: 'Growth',
  },
  {
    num: '06',
    icon: '🔍',
    title: 'UX Research',
    text: 'User interviews, heatmaps, A/B testing. We replace assumptions with evidence before we build.',
    tag: 'Research',
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="max-w">
        <div className={styles.header}>
          <div>
            <span className="section-label">What We Do</span>
            <h2 className="section-title">
              Services Built for<br />
              <em>Bold Brands.</em>
            </h2>
          </div>
          <p className={styles.desc}>
            Every service is a weapon. Choose the ones that fit your stage —
            or let us build the full arsenal.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((svc, i) => (
            <motion.div
              key={svc.num}
              className={styles.card}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: '-50px' }}
              variants={fadeUp}
            >
              <div className={styles.cardNum}>{svc.num}</div>
              <span className={styles.cardIcon}>{svc.icon}</span>
              <h3 className={styles.cardTitle}>{svc.title}</h3>
              <p className={styles.cardText}>{svc.text}</p>
              <span className={styles.tag}>{svc.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
