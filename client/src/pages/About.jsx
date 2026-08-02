import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Recycle, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/common/SectionTitle";
import { reveal } from "../utils/animations";

const heroImage = "/images/gau.png";

const milestones = [
  { year: "2020", title: "The Idea", text: "Neevar was born from a simple question — what if the most sacred material in Indian homes could also be the most sustainable?" },
  { year: "2021", title: "First Murti", text: "Our first handcrafted Ganesh murti was made in a small workshop in Gujarat, by two artisans who had spent decades working with natural clay." },
  { year: "2022", title: "Growing Family", text: "We expanded our artisan community to 12 craftspeople across three states, each bringing their own regional tradition to every piece." },
  { year: "2023", title: "Pan-India", text: "Neevar began delivering across India, bringing mindful, earth-honouring products to thousands of homes." },
  { year: "2026", title: "Today", text: "We now offer 50+ products, work with 40+ artisans, and are committed to making sustainable living a joyful, sacred choice." },
];

function About() {
  return (
    <>
      {/* Hero */}
      <section className="about-hero">
        <div className="about-hero-image">
          <img src={heroImage} alt="Neevar artisan crafting" />
        </div>
        <div className="shell about-hero-content">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <p className="eyebrow"><span /> Our story</p>
            <h1>A humble material.<br /><em>A sacred purpose.</em></h1>
            <p className="hero-copy">
              We are Neevar — a small team of dreamers, artisans, and nature lovers on a mission
              to make sustainable living beautiful, sacred, and deeply Indian.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission shell">
        <div className="about-mission-grid">
          <motion.div className="mission-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <Leaf size={28} color="var(--green-600)" />
            <h3>Our Mission</h3>
            <p>To create handcrafted, 100% natural products from pure cow dung that honour Indian tradition, support local artisans, and protect our planet — one mindful choice at a time.</p>
          </motion.div>
          <motion.div className="mission-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.1 }}>
            <Sparkles size={28} color="var(--gold)" />
            <h3>Our Vision</h3>
            <p>A world where every home is a sanctuary of natural beauty, where sacred rituals are eco-conscious acts, and where ancient wisdom and modern living coexist peacefully.</p>
          </motion.div>
          <motion.div className="mission-card" variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <Heart size={28} color="var(--terracotta)" />
            <h3>Our Values</h3>
            <p>Purity in materials. Reverence in craft. Honesty in business. Care for artisans. Love for the earth. These are not just values — they are the reason Neevar exists.</p>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="about-timeline">
        <div className="shell">
          <SectionTitle kicker="How we got here" title={<>Our<br /><em>journey.</em></>} />
          <div className="timeline">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}
                variants={reveal}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="timeline-year">{m.year}</div>
                <div className="timeline-content">
                  <h4>{m.title}</h4>
                  <p>{m.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta shell">
        <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <Recycle size={36} color="var(--green-600)" />
          <h2>Ready to make a mindful choice?</h2>
          <p>Every Neevar product is a small act of love — for your home, your rituals, and our earth.</p>
          <Link className="button primary" to="/shop">Explore the collection <ArrowRight size={16} /></Link>
        </motion.div>
      </section>
    </>
  );
}

export default About;
