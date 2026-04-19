import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import styles from './FAQ.module.css'

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: "It depends on scope. A brand identity + landing page takes 2–3 weeks. A full web build with custom features runs 4–8 weeks. We always give you a clear timeline upfront — and we stick to it.",
  },
  {
    q: 'What does it cost to work with XpressDev?',
    a: "Pricing is project-based and depends on what you need. We don't do one-size-fits-all. Once we understand your goals we'll give you a clear, itemised quote — no surprises, ever.",
  },
  {
    q: 'Do you work with early-stage startups?',
    a: "Absolutely. Some of our most exciting work is with founders at the zero-to-one stage. If you have a clear vision and the drive to build, we want to be your first call.",
  },
  {
    q: 'Will I have direct access to the people building my product?',
    a: "Yes — always. There's no account manager acting as a middleman. You talk directly to the people doing the work. That's a promise, not a pitch.",
  },
  {
    q: 'What happens after launch?',
    a: "We don't disappear. Every project includes a post-launch support period. We also offer ongoing retainer packages for brands that want a permanent digital partner in their corner.",
  },
  {
    q: 'Can you integrate AI into my existing product?',
    a: "Yes. We've worked with OpenAI, Claude, and custom fine-tuned models. Whether it's a chatbot, content generator, or intelligent workflow — if AI can help your product, we'll find the right way to build it.",
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq" className={styles.section}>
      <div className="max-w">
        <div className={styles.header}>
          <span className="section-label section-label--muted">Got Questions?</span>
          <h2 className={`section-title section-title--dark`}>
            Everything You <mark>Need to Know.</mark>
          </h2>
        </div>

        <div className={styles.list}>
          {faqs.map(({ q, a }, i) => (
            <div key={i} className={`${styles.item} ${openIndex === i ? styles.itemOpen : ''}`}>
              <button className={styles.question} onClick={() => toggle(i)}>
                <span>{q}</span>
                <span className={`${styles.icon} ${openIndex === i ? styles.iconOpen : ''}`}>+</span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={styles.answerWrap}
                  >
                    <p className={styles.answer}>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
