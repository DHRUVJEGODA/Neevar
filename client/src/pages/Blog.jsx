import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionTitle from "../components/common/SectionTitle";
import { journalPosts } from "../data/constants";
import { reveal } from "../utils/animations";

function Blog() {
  return (
    <>
      <div className="page-hero">
        <div className="shell">
          <SectionTitle
            kicker="From the journal"
            title={<>Wisdom for a more<br /><em>mindful life.</em></>}
            text="Stories, guides, and gentle nudges towards conscious, sacred living."
          />
        </div>
      </div>

      <section className="blog-section shell">
        <div className="journal-grid">
          {journalPosts.map((post, index) => (
            <motion.div
              key={post.title}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="journal-card">
                <div className={`journal-art journal-${index + 1}`}>
                  {index === 0 ? "ॐ" : index === 1 ? "❧" : "✦"}
                </div>
                <p><span>{post.tag}</span> {post.date}</p>
                <h3>{post.title}</h3>
                <small>Read article <ArrowRight size={13} /></small>
              </Link>
            </motion.div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "var(--muted)", marginTop: 60, fontSize: 14 }}>
          More stories coming soon. Subscribe to our newsletter to get them first.
        </p>
      </section>
    </>
  );
}

export default Blog;
