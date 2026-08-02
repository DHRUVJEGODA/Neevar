import React from "react";
import { trustItems } from "../../data/constants";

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

export default TrustBar;
