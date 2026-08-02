import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { reveal } from "../utils/animations";

function NotFound() {
  return (
    <div className="not-found-page">
      <div className="shell">
        <motion.div
          className="not-found-content"
          variants={reveal}
          initial="hidden"
          animate="visible"
        >
          <div className="not-found-art">❧</div>
          <p className="eyebrow"><span /> 404 — Page not found</p>
          <h1>Lost in<br /><em>the wilderness.</em></h1>
          <p>The page you are looking for has returned to nature.<br />Let&apos;s bring you back home.</p>
          <Link className="button primary" to="/">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

export default NotFound;
