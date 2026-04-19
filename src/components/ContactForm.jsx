import React, { useState } from "react";
import { motion } from "framer-motion";
import styles from "./ContactForm.module.css";

const details = [
  { icon: "📧", label: "Email Us", value: "hello@xpressdev.studio" },
  { icon: "📍", label: "Location", value: "Remote-first. Worldwide." },
  { icon: "⏱", label: "Response Time", value: "Within 24 hours. Always." },
];

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ VALIDATION
  const validate = () => {
    const e = {};

    if (!form.name.trim()) {
      e.name = "Name is required";
    }

    if (!form.email.trim()) {
      e.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Enter a valid email address";
    }

    if (!form.phone.trim()) {
      e.phone = "Phone number is required";
    } else if (!/^[6-9]\d{9}$/.test(form.phone)) {
      e.phone = "Enter a valid 10-digit phone number";
    }

    if (!form.message.trim()) {
      e.message = "Message is required";
    } else if (form.message.trim().length < 10) {
      e.message = "Message should be at least 10 characters";
    }

    return e;
  };

  // ✅ INPUT HANDLER
  const handleChange = (field) => (ev) => {
    let value = ev.target.value;

    // Prevent letters in phone
    if (field === "phone") {
      value = value.replace(/\D/g, "");
    }

    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };
  const API_URL = import.meta.env.VITE_API_URL;
  // ✅ SUBMIT HANDLER
  const handleSubmit = async (ev) => {
    ev.preventDefault();

    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API_URL}/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setForm({ name: "", phone: "", email: "", message: "" });
      } else {
        alert("Failed to send message");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="max-w">
        <div className={styles.split}>
          {/* LEFT SIDE */}
          <div className={styles.left}>
            <span className="section-label">Let's Talk</span>
            <h2 className={`section-title ${styles.title}`}>
              Ready to Build
              <br />
              Something <em>Remarkable?</em>
            </h2>
            <p className={styles.intro}>
              Tell us about your project. We'll get back within 24 hours.
            </p>

            <div className={styles.details}>
              {details.map(({ icon, label, value }) => (
                <div key={label} className={styles.detail}>
                  <div className={styles.detailIcon}>{icon}</div>
                  <div>
                    <strong className={styles.detailLabel}>{label}</strong>
                    <span className={styles.detailValue}>{value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className={styles.right}>
            {submitted ? (
              <motion.div
                className={styles.success}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <div className={styles.successIcon}>✦</div>
                <h3 className={styles.successTitle}>Message received!</h3>
                <p className={styles.successText}>We'll contact you soon 🚀</p>
              </motion.div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.row}>
                  <div className={styles.group}>
                    <label className={styles.label}>Full Name</label>
                    <input
                      className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
                      value={form.name}
                      onChange={handleChange("name")}
                    />
                    {errors.name && (
                      <span className={styles.error}>{errors.name}</span>
                    )}
                  </div>

                  <div className={styles.group}>
                    <label className={styles.label}>Phone Number</label>
                    <input
                      className={`${styles.input} ${errors.phone ? styles.inputError : ""}`}
                      value={form.phone}
                      onChange={handleChange("phone")}
                      maxLength={10}
                    />
                    {errors.phone && (
                      <span className={styles.error}>{errors.phone}</span>
                    )}
                  </div>
                </div>

                <div className={styles.group}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
                    value={form.email}
                    onChange={handleChange("email")}
                  />
                  {errors.email && (
                    <span className={styles.error}>{errors.email}</span>
                  )}
                </div>

                <div className={styles.group}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
                    value={form.message}
                    onChange={handleChange("message")}
                  />
                  {errors.message && (
                    <span className={styles.error}>{errors.message}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className={styles.submit}
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send Message →"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
