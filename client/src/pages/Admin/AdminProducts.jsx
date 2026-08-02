import React, { useState } from "react";
import { Edit2, Plus, Search, Trash2 } from "lucide-react";
import { products as staticProducts } from "../../data/products";

function AdminProducts() {
  const [search, setSearch] = useState("");
  const filtered = staticProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Products</h1>
          <p>{staticProducts.length} products in your catalogue</p>
        </div>
        <button className="button primary">
          <Plus size={15} /> Add Product
        </button>
      </div>

      <div className="admin-toolbar">
        <label className="product-search" style={{ border: "1px solid var(--line)", padding: "6px 12px", borderRadius: 8 }}>
          <Search size={15} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." />
        </label>
      </div>

      <div className="admin-table">
        <div className="admin-table-head products-head">
          <span>Product</span>
          <span>Category</span>
          <span>Price</span>
          <span>Rating</span>
          <span>Actions</span>
        </div>
        {filtered.map((product) => (
          <div key={product.id} className="admin-table-row products-row">
            <div className="admin-product-cell">
              <div className={`admin-product-thumb ${product.art}`}>
                <img src={product.image} alt={product.name} />
              </div>
              <div>
                <strong>{product.name}</strong>
                <small>{product.eyebrow}</small>
              </div>
            </div>
            <span>{product.category}</span>
            <span>₹{product.price}</span>
            <span>{product.rating} ★ ({product.reviews})</span>
            <div className="admin-actions">
              <button className="admin-action-btn edit" aria-label="Edit product"><Edit2 size={14} /></button>
              <button className="admin-action-btn delete" aria-label="Delete product"><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminProducts;
