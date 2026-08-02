import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlisted, setWishlisted] = useState(() => {
    try {
      const stored = localStorage.getItem("neevar_wishlist");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("neevar_wishlist", JSON.stringify(wishlisted));
  }, [wishlisted]);

  const toggleWishlist = useCallback((id) => {
    setWishlisted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }, []);

  const isWishlisted = useCallback(
    (id) => wishlisted.includes(id),
    [wishlisted]
  );

  return (
    <WishlistContext.Provider value={{ wishlisted, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used inside WishlistProvider");
  return ctx;
}
