import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";
import { reveal } from "../utils/animations";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900)); // TODO: wire to email API
    setSent(true);
    setLoading(false);
  };

  return (
    <>
      <div className="page-hero">
        <div className="shell">
          <SectionTitle
            kicker="We'd love to hear from you"
            title={<>Get in<br /><em>touch.</em></>}
            text="Whether it's a question about an order, a custom gifting enquiry, or simply to say hello — we're here."
          />
        </div>
      </div>

      <section className="contact-section shell">
        <div className="contact-grid">
          {/* Info */}
          <motion.div className="contact-info" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="contact-info-item">
              <Mail size={20} color="var(--green-600)" />
              <div>
                <strong>Email us</strong>
                <a href="mailto:hello@neevar.in">hello@neevar.in</a>
              </div>
            </div>
            <div className="contact-info-item">
              <Phone size={20} color="var(--green-600)" />
              <div>
                <strong>Call us</strong>
                <a href="tel:+919876543210">+91 98765 43210</a>
                <small>Mon – Sat, 10 AM to 6 PM</small>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={20} color="var(--green-600)" />
              <div>
                <strong>Our workshop</strong>
                <p>Neevar Artisan Studio,<br />Ahmedabad, Gujarat — 380001</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
            {sent ? (
              <div className="contact-success">
                <div className="not-found-art" style={{ fontSize: 56 }}>❧</div>
                <h3>Message received!</h3>
                <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form className="contact-form auth-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input id="contact-name" name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input id="contact-subject" name="subject" value={form.subject} onChange={handleChange} placeholder="Order enquiry, gifting, etc." required />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us how we can help..."
                    required
                    style={{ resize: "vertical", padding: "13px 15px", border: "1px solid rgba(36,74,53,0.18)", borderRadius: 8, fontFamily: "var(--sans)", fontSize: 14, color: "var(--green-900)", background: "#fff", outline: "none" }}
                  />
                </div>
                <button type="submit" className="button primary auth-submit" disabled={loading}>
                  {loading ? "Sending..." : <>Send Message <ArrowRight size={15} /></>}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Contact;
