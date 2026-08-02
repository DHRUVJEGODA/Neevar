import React from "react";

function ProductPhoto({ product, className = "", loading = "lazy", children }) {
  return (
    <div className={`product-image ${product.art} ${className}`}>
      <img className="product-photo" src={product.image} alt={product.name} loading={loading} />
      {children}
    </div>
  );
}

export default ProductPhoto;
