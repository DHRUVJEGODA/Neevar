import React from "react";
import { Link } from "react-router-dom";

const logoImage = "/images/neevar-logo.svg";

function Logo({ light = false }) {
  return (
    <Link className={`logo ${light ? "logo-light" : ""}`} to="/" aria-label="Neevar home">
      <span className="logo-mark">
        <img src={logoImage} alt="" />
      </span>
      <span>
        <strong>Neevar</strong>
        <small>from nature, back to nature</small>
      </span>
    </Link>
  );
}

export default Logo;
