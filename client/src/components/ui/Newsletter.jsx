import React, { useState } from "react";
import { ArrowRight } from "lucide-react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email || loading) return;
    setLoading(true);
    // TODO: wire up to /api/v1/newsletter when backend is ready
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
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Your email address"
            aria-label="Email address"
          />
          <button type="submit" disabled={loading} style={{ opacity: loading ? 0.7 : 1 }}>
            {loading ? "Joining..." : <><span>Subscribe</span> <ArrowRight size={15} /></>}
          </button>
        </form>
        {joined && <span className="newsletter-success">Welcome to the Neevar family.</span>}
      </div>
    </section>
  );
}

export default Newsletter;
