import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Leaf,
  PackageCheck,
  Play,
  Quote,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/common/SectionTitle";
import CountUp from "../components/common/CountUp";
import TrustBar from "../components/common/TrustBar";
import ProductCard from "../components/ui/ProductCard";
import QuickView from "../components/ui/QuickView";
import Newsletter from "../components/ui/Newsletter";
import { products, filters, newArrivalIds } from "../data/products";
import { impact, testimonials, values, journalPosts } from "../data/constants";
import { reveal } from "../utils/animations";

const heroImage = "/images/gau.png";
const heroBgImage = "/images/back%20ground.png";
const festivalImage = "/images/havan%20samgri.png";

/* ── Hero ── */
function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 850], [0, 110]);

  return (
    <section id="top" className="hero">
      <motion.div className="hero-image" style={{ y: bgY, backgroundImage: `url(${heroBgImage})` }} />
      <div className="hero-wash" />
      <div className="leaf leaf-one">❧</div>
      <div className="leaf leaf-two">❧</div>
      <div className="shell hero-content">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="eyebrow"><span /> Pure. Sacred. Sustainable.</p>
          <h1>From Nature,<br /><em>Back to Nature.</em></h1>
          <p className="hero-copy">
            100% organic cow dung products crafted for spirituality,
            sustainability, and a greener future.
          </p>
          <div className="hero-buttons">
            <Link className="button primary" to="/shop">Shop collection <ArrowRight size={16} /></Link>
            <a className="text-button" href="#story"><Play size={14} fill="currentColor" /> Discover our story</a>
          </div>
          <div className="hero-notes">
            <span><BadgeCheck size={16} /> 100% Organic</span>
            <span><ShieldCheck size={16} /> Chemical Free</span>
            <span><PackageCheck size={16} /> Pan-India Delivery</span>
          </div>
        </motion.div>
      </div>
      <a href="#collections" className="scroll-hint">Scroll to explore <span /></a>
    </section>
  );
}

/* ── Categories ── */
import { categories } from "../data/categories";

function Categories() {
  return (
    <section id="collections" className="categories-section shell">
      <SectionTitle
        kicker="Explore our offerings"
        title={<>Crafted with purpose.<br /><em>Made for the earth.</em></>}
        text="Discover products that carry the purity of tradition into the rhythms of modern life."
      />
      <div className="categories-grid">
        {categories.map((category, index) => (
          <motion.div
            key={category.name}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <Link
              to={`/shop?category=${category.slug}`}
              className={`category-card ${category.className}`}
            >
              <div className="category-art">
                <span>{category.icon}</span>
              </div>
              <strong>{category.name}</strong>
              <small>Explore collection <ArrowRight size={13} /></small>
            </Link>
          </motion.div>
        ))}
      </div>
      <Link className="link-arrow" to="/shop">View all collections <ArrowRight size={15} /></Link>
    </section>
  );
}

/* ── Story ── */
function Story() {
  return (
    <section id="story" className="story-section">
      <div className="story-image">
        <img src={heroImage} alt="Handcrafted Ganesh murti in a green landscape" />
        <div className="story-stamp">
          <Leaf size={19} />
          <strong>100%</strong>
          <span>Natural</span>
        </div>
      </div>
      <motion.div
        className="story-content"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <p className="eyebrow"><span /> Our story</p>
        <h2>A humble material.<br /><em>A sacred purpose.</em></h2>
        <p className="story-lead">
          Every Neevar creation begins with something simple: pure natural cow dung, one of nature&apos;s
          oldest gifts to Indian homes.
        </p>
        <p>
          Our artisans handcraft each piece with patience and reverence, turning this humble material into
          products that honour tradition while making everyday living more sustainable.
        </p>
        <div className="story-values">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon size={19} />
              <span><strong>{title}</strong><small>{text}</small></span>
            </div>
          ))}
        </div>
        <Link className="link-arrow" to="/about">Read our journey <ArrowRight size={15} /></Link>
      </motion.div>
    </section>
  );
}

/* ── New Arrivals ── */
function NewArrivals({ onQuickView }) {
  const arrivals = products.filter((p) => newArrivalIds.includes(p.id));

  return (
    <section className="new-arrivals-section">
      <div className="shell new-arrivals-layout">
        <motion.div
          className="new-arrivals-copy"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="eyebrow"><span /> Freshly added</p>
          <h2>New rituals,<br /><em>ready for your home.</em></h2>
          <p>
            A curated edit of gifts, wellness care, sacred vastra, and everyday beauty
            products crafted with Neevar&apos;s natural-first promise.
          </p>
          <Link className="button primary" to="/shop?filter=new">Shop new arrivals <ArrowRight size={16} /></Link>
        </motion.div>
        <div className="new-arrivals-grid">
          {arrivals.map((product, index) => (
            <motion.article
              className={`arrival-card ${index === 0 ? "arrival-featured" : ""}`}
              key={product.id}
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: index * 0.06 }}
            >
              <div className="arrival-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                <span>{product.eyebrow}</span>
              </div>
              <div className="arrival-content">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <p><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del></p>
                <div className="arrival-actions">
                  <button onClick={() => onQuickView(product)} aria-label={`View details for ${product.name}`}>
                    Details <ArrowRight size={13} />
                  </button>
                  <button onClick={() => onQuickView(product)} aria-label={`Quick view ${product.name}`}>
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Product Section ── */
function ProductSection({ onQuickView }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visibleProducts = useMemo(
    () =>
      products.filter((p) => {
        const filterMatch = filter === "All" || p.category === filter;
        const queryMatch = p.name.toLowerCase().includes(query.toLowerCase());
        return filterMatch && queryMatch;
      }),
    [filter, query]
  );

  return (
    <section id="shop" className="products-section">
      <div className="shell">
        <SectionTitle
          kicker="Our bestsellers"
          title={<>Loved by you.<br /><em>Made by nature.</em></>}
          text="Thoughtfully made, naturally pure, and chosen for meaningful everyday rituals."
        />
        <div className="products-toolbar">
          <div className="filter-tabs">
            {filters.map((item) => (
              <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""}>
                {item}
              </button>
            ))}
          </div>
          <label className="product-search">
            <Search size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" />
          </label>
        </div>
        <motion.div layout className="products-grid">
          <AnimatePresence>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={onQuickView} />
            ))}
          </AnimatePresence>
        </motion.div>
        {visibleProducts.length === 0 && (
          <p className="empty-products">No products found. Try a different search.</p>
        )}
        <Link className="button outline" to="/shop">Explore all products <ArrowRight size={16} /></Link>
      </div>
    </section>
  );
}

/* ── Impact ── */
function Impact() {
  return (
    <section id="impact" className="impact-section">
      <div className="shell">
        <SectionTitle
          kicker="Small choices. Lasting change."
          title={<>Together, we&apos;re creating<br /><em>a greener tomorrow.</em></>}
          text="Every mindful purchase is a gentle step towards a cleaner, more conscious world."
          center
          light
        />
        <div className="impact-grid">
          {impact.map(({ value, suffix, label, icon: Icon }) => (
            <motion.div
              className="impact-stat"
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Icon size={22} />
              <CountUp value={value} suffix={suffix} />
              <span>{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Festival Banner ── */
function FestivalBanner() {
  return (
    <section className="festival shell">
      <div className="festival-bg" style={{ backgroundImage: `url(${festivalImage})` }} />
      <motion.div
        className="festival-content"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <p className="eyebrow"><span /> Celebrate consciously</p>
        <h2>Festivals rooted<br /><em>in nature.</em></h2>
        <p>Ganesh Chaturthi • Janmashtami • Diwali • Holika Dahan</p>
        <Link className="button primary" to="/shop?filter=festival">Explore festival edit <ArrowRight size={16} /></Link>
      </motion.div>
    </section>
  );
}

/* ── Testimonials ── */
function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const go = (amount) =>
    setActive((current) => (current + amount + testimonials.length) % testimonials.length);

  return (
    <section className="testimonials">
      <div className="shell testimonial-layout">
        <SectionTitle
          kicker="Words that warm our hearts"
          title={<>Stories from the<br /><em>Neevar family.</em></>}
          text="The trust of our community helps ancient wisdom find a place in modern homes."
        />
        <div className="testimonial-side">
          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              className="testimonial-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35 }}
            >
              <Quote size={26} fill="currentColor" />
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <blockquote>"{testimonial.quote}"</blockquote>
              <div className="testimonial-author">
                <span>{testimonial.name.split(" ").map((w) => w[0]).join("")}</span>
                <div>
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.city}, India</small>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="testimonial-controls">
            <div>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={active === i ? "active" : ""}
                  onClick={() => setActive(i)}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
            <span>
              <button onClick={() => go(-1)} aria-label="Previous review"><ChevronLeft size={17} /></button>
              <button onClick={() => go(1)} aria-label="Next review"><ChevronRight size={17} /></button>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Journal ── */
function Journal() {
  return (
    <section id="journal" className="journal shell">
      <SectionTitle
        kicker="From the journal"
        title={<>Wisdom for a more<br /><em>mindful way of life.</em></>}
      />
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
    </section>
  );
}

/* ── Landing Page (main export) ── */
function Landing() {
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  return (
    <>
      <main>
        <Hero />
        <TrustBar />
        <Categories />
        <Story />
        <NewArrivals onQuickView={setQuickViewProduct} />
        <ProductSection onQuickView={setQuickViewProduct} />
        <Impact />
        <FestivalBanner />
        <Testimonials />
        <Journal />
        <Newsletter />
      </main>
      <AnimatePresence>
        {quickViewProduct && (
          <QuickView
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default Landing;
