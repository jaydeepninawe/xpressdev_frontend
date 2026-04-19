import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Home", id: "hero" },
    { label: "Services", id: "services" },
    { label: "Process", id: "process" },
    { label: "FAQ", id: "faq" },
  ];

  const phoneNumber = "+917666974437";

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
      {/* Logo */}
      <div className={styles.logo} onClick={() => scrollToSection("hero")}>
        Xpress<span>Dev</span>
      </div>

      {/* Desktop links */}
      <div className={styles.links}>
        {links.map((l) => (
          <button
            key={l.id}
            className={styles.link}
            onClick={() => scrollToSection(l.id)}
          >
            {l.label}
          </button>
        ))}

        {/* 📞 Call Button */}
        <a href={`tel:${phoneNumber}`} className={styles.callBtn}>
          📞 Call Us
        </a>

        {/* CTA */}
        <button
          className={styles.cta}
          onClick={() => scrollToSection("contact")}
        >
          Get in Touch →
        </button>
      </div>

      {/* Mobile hamburger */}
      <button
        className={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span className={menuOpen ? styles.barOpen1 : styles.bar} />
        <span className={menuOpen ? styles.barOpen2 : styles.bar} />
        <span className={menuOpen ? styles.barOpen3 : styles.bar} />
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {links.map((l) => (
            <button
              key={l.id}
              className={styles.mobileLink}
              onClick={() => {
                scrollToSection(l.id);
                setMenuOpen(false);
              }}
            >
              {l.label}
            </button>
          ))}

          {/* 📞 Mobile Call Button */}
          <a
            href={`tel:${phoneNumber}`}
            className={styles.mobileCall}
            onClick={() => setMenuOpen(false)}
          >
            📞 Call Us
          </a>

          {/* Mobile CTA */}
          <button
            className={styles.mobileCta}
            onClick={() => {
              scrollToSection("contact");
              setMenuOpen(false);
            }}
          >
            Get in Touch →
          </button>
        </div>
      )}
    </nav>
  );
}
