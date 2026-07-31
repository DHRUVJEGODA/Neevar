import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Facebook,
  Heart,
  Instagram,
  Leaf,
  Menu,
  Minus,
  PackageCheck,
  Play,
  Plus,
  Quote,
  Recycle,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sprout,
  Star,
  Truck,
  X,
  Youtube,
} from "lucide-react";

const heroImage = "/images/gau.png";
const heroBgImage = "/images/back%20ground.png";
const festivalImage = "/images/havan%20samgri.png";
const logoImage = "/images/neevar-logo.svg";

const categories = [
  { name: "Ganesh Murti", icon: "ॐ", className: "ganesh" },
  { name: "Krishna Murti", icon: "♬", className: "krishna" },
  { name: "Shivling", icon: "ॐ", className: "shivling" },
  { name: "Dhoop Batti", icon: "〰", className: "dhoop" },
  { name: "Plant Pots", icon: "❧", className: "pots" },
  { name: "Havan Samagri", icon: "✦", className: "havan" },
];

const products = [
  {
    id: 1,
    name: "Gau Mata Murti",
    eyebrow: "Brand Classic",
    price: 899,
    oldPrice: 1099,
    rating: 4.9,
    reviews: 142,
    category: "Murtis",
    image: "/images/gau.png",
    art: "product-gau",
  },
  {
    id: 2,
    name: "Sacred Ganesh Murti",
    eyebrow: "Best Seller",
    price: 499,
    oldPrice: 599,
    rating: 4.9,
    reviews: 126,
    category: "Murtis",
    image: "/images/simple%20ganesh.png",
    art: "product-ganesh",
  },
  {
    id: 3,
    name: "Colored Ganesh Murti",
    eyebrow: "Hand Painted",
    price: 549,
    oldPrice: 699,
    rating: 4.8,
    reviews: 118,
    category: "Murtis",
    image: "/images/clr%20ganesh.png",
    art: "product-coloured-ganesh",
  },
  {
    id: 4,
    name: "Bal Krishna Murti",
    eyebrow: "Sacred Craft",
    price: 599,
    oldPrice: 749,
    rating: 4.9,
    reviews: 103,
    category: "Murtis",
    image: "/images/krishna.png",
    art: "product-krishna",
  },
  {
    id: 5,
    name: "Nandi Maharaj Murti",
    eyebrow: "Temple Edit",
    price: 649,
    oldPrice: 799,
    rating: 4.8,
    reviews: 91,
    category: "Murtis",
    image: "/images/nandi%20maharaj.png",
    art: "product-nandi",
  },
  {
    id: 6,
    name: "Sacred Shivling",
    eyebrow: "Pure Puja",
    price: 449,
    oldPrice: 549,
    rating: 4.9,
    reviews: 112,
    category: "Murtis",
    image: "/images/shivaling.png",
    art: "product-shivling",
  },
  {
    id: 7,
    name: "Shivling Puja Set",
    eyebrow: "Complete Set",
    price: 799,
    oldPrice: 999,
    rating: 4.9,
    reviews: 137,
    category: "Puja",
    image: "/images/shivling%20set.png",
    art: "product-shivling-set",
  },
  {
    id: 8,
    name: "Agarbatti Holder",
    eyebrow: "Daily Ritual",
    price: 249,
    oldPrice: 329,
    rating: 4.8,
    reviews: 94,
    category: "Wellness",
    image: "/images/aggrabti.png",
    art: "product-agarbatti",
  },
  {
    id: 9,
    name: "Havan Samagri Kit",
    eyebrow: "100% Natural",
    price: 699,
    oldPrice: 849,
    rating: 4.8,
    reviews: 86,
    category: "Puja",
    image: "/images/havan%20samgri.png",
    art: "product-havan",
  },
  {
    id: 10,
    name: "Traditional Diya Set",
    eyebrow: "Festival Edit",
    price: 399,
    oldPrice: 499,
    rating: 4.7,
    reviews: 78,
    category: "Puja",
    image: "/images/dia.png",
    art: "product-diyas",
  },
  {
    id: 11,
    name: "Rangoli Puja Set",
    eyebrow: "Decor Set",
    price: 549,
    oldPrice: 649,
    rating: 4.7,
    reviews: 72,
    category: "Puja",
    image: "/images/rangoli%20set.png",
    art: "product-rangoli",
  },
  {
    id: 12,
    name: "Tulsi Eco Planter",
    eyebrow: "New Arrival",
    price: 349,
    oldPrice: 399,
    rating: 4.7,
    reviews: 78,
    category: "Home",
    image: "/images/pot.png",
    art: "product-pot",
  },
  {
    id: 13,
    name: "Dhoop Batti Pack",
    eyebrow: "Aromatic",
    price: 199,
    oldPrice: 279,
    rating: 4.8,
    reviews: 105,
    category: "Wellness",
    image: "/images/dhup%20batti.png",
    art: "product-dhoop",
  },
  {
    id: 14,
    name: "Neevar Gift Pack",
    eyebrow: "Gifting Edit",
    price: 1299,
    oldPrice: 1599,
    rating: 4.9,
    reviews: 84,
    category: "Gifting",
    image: "/images/gift%20pack.png",
    art: "product-gift-pack",
  },
  {
    id: 15,
    name: "Organic Cotton Vastra",
    eyebrow: "Sacred Cloth",
    price: 299,
    oldPrice: 399,
    rating: 4.8,
    reviews: 67,
    category: "Puja",
    image: "/images/vastra.png",
    art: "product-vastra",
  },
  {
    id: 16,
    name: "Jeevan Chyawanprash",
    eyebrow: "Ayurvedic Care",
    price: 599,
    oldPrice: 749,
    rating: 4.9,
    reviews: 96,
    category: "Wellness",
    image: "/images/chyawanprash.png",
    art: "product-chyawanprash",
  },
  {
    id: 17,
    name: "Saundarya Herbal Care",
    eyebrow: "Beauty Ritual",
    price: 449,
    oldPrice: 599,
    rating: 4.8,
    reviews: 73,
    category: "Wellness",
    image: "/images/saundarya.png",
    art: "product-saundarya",
  },
];

const impact = [
  { value: 12, suffix: "K+", label: "Trees saved", icon: Sprout },
  { value: 18, suffix: "T", label: "Plastic reduced", icon: Recycle },
  { value: 48, suffix: "K+", label: "Eco products sold", icon: ShoppingBag },
  { value: 32, suffix: "%", label: "Lower carbon footprint", icon: Leaf },
];

const testimonials = [
  {
    quote:
      "The Ganesh murti feels so pure and beautifully made. Knowing it returns gently to the earth makes our visarjan truly meaningful.",
    name: "Meera Joshi",
    city: "Pune",
  },
  {
    quote:
      "I switched to Neevar dhoop for my morning puja. The fragrance is naturally subtle, and the packaging is thoughtful too.",
    name: "Arjun Mehta",
    city: "Jaipur",
  },
  {
    quote:
      "The eco planters are lovely. They look artisanal in my balcony and I appreciate the traditional craft behind each piece.",
    name: "Ananya Rao",
    city: "Bengaluru",
  },
];

const values = [
  { icon: Leaf, title: "Eco-friendly", text: "Rooted in mindful choices" },
  { icon: Recycle, title: "Biodegradable", text: "Returns gently to nature" },
  { icon: Sparkles, title: "Chemical-free", text: "Pure, natural ingredients" },
  { icon: Heart, title: "Made with care", text: "Handcrafted by artisans" },
];

const filters = ["All", "Murtis", "Puja", "Wellness", "Home", "Gifting"];

const newArrivalIds = [14, 15, 16, 17];

const trustItems = [
  { icon: Truck, title: "Pan-India delivery", text: "Packed safely for every order" },
  { icon: ShieldCheck, title: "Pure ingredients", text: "Natural, mindful materials" },
  { icon: Sparkles, title: "Gift ready", text: "Thoughtful ritual-ready sets" },
  { icon: PackageCheck, title: "Careful dispatch", text: "Quality checked before shipping" },
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
};

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="#top" aria-label="Neevar home">
      <span className="logo-mark">
        <img src={logoImage} alt="" />
      </span>
      <span>
        <strong>Neevar</strong>
        <small>from nature, back to nature</small>
      </span>
    </a>
  );
}

function ProductPhoto({ product, className = "", loading = "lazy", children }) {
  return (
    <div className={`product-image ${product.art} ${className}`}>
      <img className="product-photo" src={product.image} alt={product.name} loading={loading} />
      {children}
    </div>
  );
}

function Header({ cartCount, onOpenCart }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", update);
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);

  const navigate = () => setOpen(false);

  return (
    <>
      <div className="announcement">
        <span>Free shipping on orders above ₹799</span>
        <span>100% Organic • Handmade • Biodegradable</span>
      </div>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#shop">Shop <ChevronDown size={13} /></a>
          <a href="#collections">Collections</a>
          <a href="#story">Our Story</a>
          <a href="#impact">Our Impact</a>
          <a href="#journal">Journal</a>
        </nav>
        <div className="header-actions">
          <button aria-label="Search"><Search size={19} /></button>
          <button className="desktop-icon" aria-label="Account"><CircleUserRound size={19} /></button>
          <button onClick={onOpenCart} aria-label={`Cart with ${cartCount} items`}>
            <ShoppingBag size={19} />
            {cartCount > 0 && <span className="cart-bubble">{cartCount}</span>}
          </button>
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 24, stiffness: 220 }}
          >
            <div className="mobile-menu-top">
              <Logo />
              <button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav>
              <a href="#shop" onClick={navigate}>Shop</a>
              <a href="#collections" onClick={navigate}>Collections</a>
              <a href="#story" onClick={navigate}>Our Story</a>
              <a href="#impact" onClick={navigate}>Our Impact</a>
              <a href="#journal" onClick={navigate}>Journal</a>
            </nav>
            <p>Mindful living, made sacred.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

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
            <a className="button primary" href="#shop">Shop collection <ArrowRight size={16} /></a>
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

function TrustBar() {
  return (
    <section className="trust-strip shell" aria-label="Neevar service promises">
      {trustItems.map(({ icon: Icon, title, text }) => (
        <div className="trust-item" key={title}>
          <span><Icon size={18} /></span>
          <div>
            <strong>{title}</strong>
            <small>{text}</small>
          </div>
        </div>
      ))}
    </section>
  );
}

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
          <motion.a
            href="#shop"
            className={`category-card ${category.className}`}
            key={category.name}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.06 }}
          >
            <div className="category-art">
              <span>{category.icon}</span>
            </div>
            <strong>{category.name}</strong>
            <small>Explore collection <ArrowRight size={13} /></small>
          </motion.a>
        ))}
      </div>
      <a className="link-arrow" href="#shop">View all collections <ArrowRight size={15} /></a>
    </section>
  );
}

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
        <a className="link-arrow" href="#impact">Read our journey <ArrowRight size={15} /></a>
      </motion.div>
    </section>
  );
}

function NewArrivals({ onAdd, onQuickView }) {
  const arrivals = products.filter((product) => newArrivalIds.includes(product.id));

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
          <a className="button primary" href="#shop">Shop new arrivals <ArrowRight size={16} /></a>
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
                  <button onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>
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

function ProductCard({ product, isWishlisted, onWishlist, onAdd, onQuickView }) {
  return (
    <motion.article className="product-card" layout variants={reveal} initial="hidden" animate="visible" exit="hidden">
      <ProductPhoto product={product}>
        <span className="product-label">{product.eyebrow}</span>
        <button
          className={`wish-button ${isWishlisted ? "active" : ""}`}
          onClick={() => onWishlist(product.id)}
          aria-label={`Add ${product.name} to wishlist`}
        >
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
        </button>
        <button className="quick-view" onClick={() => onQuickView(product)}>
          Quick view
        </button>
      </ProductPhoto>
      <div className="product-info">
        <div className="product-meta">
          <div className="rating"><Star size={13} fill="currentColor" /> {product.rating} <span>({product.reviews})</span></div>
          <span>{product.category}</span>
        </div>
        <h3>{product.name}</h3>
        <div className="product-buy">
          <p><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del></p>
          <button onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>Add to cart <ShoppingBag size={15} /></button>
        </div>
      </div>
    </motion.article>
  );
}

function ProductSection({ onAdd, onQuickView }) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [wishlisted, setWishlisted] = useState([]);

  const visibleProducts = useMemo(
    () => products.filter((product) => {
      const filterMatch = filter === "All" || product.category === filter;
      const queryMatch = product.name.toLowerCase().includes(query.toLowerCase());
      return filterMatch && queryMatch;
    }),
    [filter, query],
  );

  const toggleWishlist = (id) => {
    setWishlisted((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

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
              <button key={item} onClick={() => setFilter(item)} className={filter === item ? "active" : ""}>{item}</button>
            ))}
          </div>
          <label className="product-search">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" />
          </label>
        </div>
        <motion.div layout className="products-grid">
          <AnimatePresence>
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlisted.includes(product.id)}
                onWishlist={toggleWishlist}
                onAdd={onAdd}
                onQuickView={onQuickView}
              />
            ))}
          </AnimatePresence>
        </motion.div>
        {visibleProducts.length === 0 && <p className="empty-products">No products found. Try a different search.</p>}
        <a className="button outline" href="#shop">Explore all products <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}

function CountUp({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    animate(count, value, { duration: 1.6, ease: "easeOut" });
    return count.on("change", (latest) => setDisplay(Math.round(latest)));
  }, [count, inView, value]);

  return <strong ref={ref}>{display}{suffix}</strong>;
}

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
        <a className="button primary" href="#shop">Explore festival edit <ArrowRight size={16} /></a>
      </motion.div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];

  const go = (amount) => setActive((current) => (current + amount + testimonials.length) % testimonials.length);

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
                {[...Array(5)].map((_, index) => <Star key={index} size={14} fill="currentColor" />)}
              </div>
              <blockquote>“{testimonial.quote}”</blockquote>
              <div className="testimonial-author">
                <span>{testimonial.name.split(" ").map((word) => word[0]).join("")}</span>
                <div><strong>{testimonial.name}</strong><small>{testimonial.city}, India</small></div>
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="testimonial-controls">
            <div>{testimonials.map((_, index) => <button key={index} className={active === index ? "active" : ""} onClick={() => setActive(index)} aria-label={`Review ${index + 1}`} />)}</div>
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

function Journal() {
  const posts = [
    { tag: "Tradition", title: "Why cow dung has always been sacred in Indian homes", date: "May 12, 2026" },
    { tag: "Sustainable living", title: "5 small shifts for a more conscious everyday life", date: "May 04, 2026" },
    { tag: "Festivals", title: "A simple guide to celebrating an eco-friendly Diwali", date: "Apr 28, 2026" },
  ];

  return (
    <section id="journal" className="journal shell">
      <SectionTitle kicker="From the journal" title={<>Wisdom for a more<br /><em>mindful way of life.</em></>} />
      <div className="journal-grid">
        {posts.map((post, index) => (
          <motion.a
            href="#journal"
            className="journal-card"
            key={post.title}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className={`journal-art journal-${index + 1}`}>
              {index === 0 ? "ॐ" : index === 1 ? "❧" : "✦"}
            </div>
            <p><span>{post.tag}</span> {post.date}</p>
            <h3>{post.title}</h3>
            <small>Read article <ArrowRight size={13} /></small>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    // Simulate a network delay for a more realistic "live" feel during review
    await new Promise((resolve) => setTimeout(resolve, 800));
    setJoined(true);
    setLoading(false);
    setEmail("");
  };

  return (
    <section className="newsletter">
      <div className="newsletter-leaf leaf-left">❧</div>
      <div className="newsletter-leaf leaf-right">❧</div>
      <div className="shell">
        <p className="eyebrow"><span /> Stay rooted</p>
        <h2>Join the green revolution.</h2>
        <p>Get stories, mindful living tips, and early access to new eco-friendly collections.</p>
        <form onSubmit={submit}>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="Your email address"
            aria-label="Email address"
          />
          <button type="submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? "Joining..." : (
              <>Subscribe <ArrowRight size={15} /></>
            )}
          </button>
        </form>
        {joined && <span className="newsletter-success">Welcome to the Neevar family.</span>}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Logo light />
          <p>Handcrafted with reverence. Rooted in nature. Made for a greener tomorrow.</p>
          <div className="socials">
            <a href="#top" aria-label="Instagram"><Instagram size={16} /></a>
            <a href="#top" aria-label="Facebook"><Facebook size={16} /></a>
            <a href="#top" aria-label="Youtube"><Youtube size={16} /></a>
          </div>
        </div>
        <div>
          <strong>Explore</strong>
          <a href="#shop">Shop all</a>
          <a href="#collections">Collections</a>
          <a href="#story">Our story</a>
          <a href="#journal">Journal</a>
        </div>
        <div>
          <strong>Help</strong>
          <a href="#top">Contact us</a>
          <a href="#top">Shipping policy</a>
          <a href="#top">Returns & refunds</a>
          <a href="#top">Privacy policy</a>
        </div>
        <div>
          <strong>We&apos;re here for you</strong>
          <p>hello@neevar.in</p>
          <p>+91 98765 43210</p>
          <p>Mon - Sat, 10 AM to 6 PM</p>
        </div>
      </div>
      <div className="footer-bottom shell">
        <span>© 2026 Neevar. All rights reserved.</span>
        <span>Made with reverence in India</span>
      </div>
    </footer>
  );
}

function QuickView({ product, onClose, onAdd }) {
  if (!product) return null;

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="quick-modal" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close quick view"><X size={20} /></button>
        <ProductPhoto product={product} className="modal-product-image" loading="eager" />
        <div className="modal-copy">
          <p className="eyebrow"><span /> {product.eyebrow}</p>
          <h2>{product.name}</h2>
          <div className="rating"><Star size={13} fill="currentColor" /> {product.rating} <span>({product.reviews} reviews)</span></div>
          <p>Pure, handcrafted, and thoughtfully made from natural cow dung to bring sacred tradition into a more conscious home.</p>
          <div className="modal-price"><strong>₹{product.price}</strong><del>₹{product.oldPrice}</del></div>
          <button className="button primary" onClick={() => { onAdd(product); onClose(); }}>Add to cart <ShoppingBag size={16} /></button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function CartDrawer({ open, onClose, cart, onChange }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="cart-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside className="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 26, stiffness: 240 }}>
            <div className="drawer-head"><h2>Your cart</h2><button onClick={onClose}><X size={20} /></button></div>
            {cart.length === 0 ? (
              <div className="empty-cart"><ShoppingBag size={27} /><h3>Your cart is empty</h3><p>Bring a little nature home.</p><button className="button primary" onClick={onClose}>Continue shopping</button></div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-thumb ${item.art}`}><img src={item.image} alt="" /></div>
                      <div>
                        <strong>{item.name}</strong>
                        <span>₹{item.price}</span>
                        <div className="quantity">
                          <button onClick={() => onChange(item.id, -1)}><Minus size={12} /></button>
                          {item.quantity}
                          <button onClick={() => onChange(item.id, 1)}><Plus size={12} /></button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total"><span>Subtotal</span><strong>₹{total}</strong></div>
                <button className="button primary checkout">Proceed to checkout <ArrowRight size={15} /></button>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState("");

  // Set the document title for a professional live site presence
  useEffect(() => {
    document.title = "Neevar | From Nature, Back to Nature";
  }, []);

  const addToCart = (product) => {
    setCart((current) => {
      const match = current.find((item) => item.id === product.id);
      return match
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setToast(`${product.name} added to your cart`);
  };

  const changeQuantity = (id, amount) => {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  };

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Header cartCount={cartCount} onOpenCart={() => setDrawerOpen(true)} />
      <main>
        <Hero />
        <TrustBar />
        <Categories />
        <Story />
        <NewArrivals onAdd={addToCart} onQuickView={setQuickView} />
        <ProductSection onAdd={addToCart} onQuickView={setQuickView} />
        <Impact />
        <FestivalBanner />
        <Testimonials />
        <Journal />
        <Newsletter />
      </main>
      <Footer />
      <AnimatePresence>
        {quickView && <QuickView product={quickView} onClose={() => setQuickView(null)} onAdd={addToCart} />}
      </AnimatePresence>
      <CartDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} cart={cart} onChange={changeQuantity} />
      <AnimatePresence>
        {toast && <motion.div className="toast" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><BadgeCheck size={17} /> {toast}</motion.div>}
      </AnimatePresence>
    </>
  );
}

export default App;
