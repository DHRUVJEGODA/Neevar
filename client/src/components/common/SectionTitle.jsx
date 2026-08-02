import React from "react";
import { motion } from "framer-motion";
import { reveal } from "../../utils/animations";

function SectionTitle({ kicker, title, text, center = false, light = false }) {
  return (
    <motion.div
      className={`section-title ${center ? "center" : ""} ${light ? "light" : ""}`}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <p className="eyebrow"><span /> {kicker}</p>
      <h2>{title}</h2>
      {text && <p className="section-copy">{text}</p>}
    </motion.div>
  );
}

export default SectionTitle;
