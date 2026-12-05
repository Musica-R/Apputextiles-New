import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Mainpro.css";
import { img, FALLBACK_IMG, BANNER_IMG } from "../data/images";

const API_URL = process.env.REACT_APP_API_URL;

/* Shop By Style — all pictures are online (see ../data/images.js) */
const productss = [
  { id: 1, name: "Half Sleeve Shirts", image: "/ass/Shirt1.jpg", to: "/product" },
  { id: 2, name: "Full Sleeve Shirts", image: "/ass/Shirt2.jpg", to: "/product" },
  { id: 3, name: "Formal Shirts", image: "/ass/Shirt3.jpg", to: "/product" },
  { id: 4, name: "Casual Shirts", image: "/ass/Shirt4.jpg", to: "/product" },
  { id: 5, name: "Check Shirts", image: "/ass/Shirt5.jpg", to: "/product" },
  { id: 6, name: "Plain Shirts", image: "/ass/Shirt6.jpg", to: "/product" },
  { id: 7, name: "Office Wear", image: "/ass/Shirt7.jpg", to: "/product" },
  { id: 8, name: "Function Wear", image: "/ass/Shirt8.jpg", to: "/product" },
  { id: 9, name: "Everyday Shirts", image: "/ass/Shirt9.jpg", to: "/product" },
  { id: 10, name: "Premium Shirts", image: "/ass/Shirt10.jpg", to: "/product" },
];

/* Feature strip content */
const features = [
  {
    title: "Premium Quality",
    text: "Carefully picked fabrics and neat stitching in every shirt",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Sizes 36 to 44",
    text: "Half sleeve and full sleeve shirts in every size",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 7h11v9H3z" strokeLinejoin="round" />
        <path d="M14 10h4l3 3v3h-7z" strokeLinejoin="round" />
        <circle cx="7" cy="18" r="1.6" />
        <circle cx="17.5" cy="18" r="1.6" />
      </svg>
    ),
  },
  {
    title: "Secure Payment",
    text: "Protected checkout — cards, UPI & wallets",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Customer Care",
    text: "Call 99949 76200 or 73583 30988",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 12a8 8 0 0 1 16 0" />
        <path d="M4 12v4a2 2 0 0 0 2 2h1v-6H4z" />
        <path d="M20 12v4a2 2 0 0 1-2 2h-1v-6h3z" />
      </svg>
    ),
  },
];

/* Helper: format a numeric/string price into ₹ with thousands separators */
const formatPrice = (value) => {
  const num = Number(value);
  if (Number.isNaN(num)) return value;
  return `₹${num.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
};

const HomeProduct = () => {
  const [hotLoom, setHotLoom] = useState([]);
  const [loading, setLoading] = useState(true);

  const [bestsellers, setBestsellers] = useState([]);
  const [bestsellersLoading, setBestsellersLoading] = useState(true);

  useEffect(() => {
    const fetchHotLoom = async () => {
      try {
        const res = await fetch(`${API_URL}/products/get-looms`);
        if (!res.ok) throw new Error("API response not OK");
        const data = await res.json();
        const loomProducts = Array.isArray(data.products)
          ? data.products.filter(
            (item) => item.loom === true && item.status === "active"
          )
          : [];
        setHotLoom(loomProducts);
      } catch (error) {
        console.error("Error fetching trending shirts:", error);
        setHotLoom([]);
      } finally {
        setLoading(false);
      }
    };

    const fetchBestsellers = async () => {
      try {
        const res = await fetch(`${API_URL}/products/get-new-arrivals`);
        if (!res.ok) throw new Error("API response not OK");
        const data = await res.json();

        const bestsellerProducts = Array.isArray(data.products)
          ? data.products.filter((item) => item.status === "active")
          : [];

        setBestsellers(bestsellerProducts);
      } catch (error) {
        console.error("Error fetching Bestsellers:", error);
        setBestsellers([]);
      } finally {
        setBestsellersLoading(false);
      }
    };

    fetchHotLoom();
    fetchBestsellers();
  }, []);

  return (
    <section className="homeproduct-section" id="offers">
      {/* Trending Shirts — live API data, 5 per row */}
      <div className="section-heading">
        <span className="eyebrow">Fresh Picks</span>
        <h2>Trending Shirts</h2>
        <div className="ornament">
          <span className="ornament-line" />
          <span className="ornament-dot">✦</span>
          <span className="ornament-line" />
        </div>
      </div>

      <div className="homeproduct-grid grid-5">
        {loading ? (
          <p className="state-msg">Loading products...</p>
        ) : hotLoom.length > 0 ? (
          hotLoom.map((product) => {
            // Actual API shape: id (not _id), and image lives inside
            // attributes[0].image_url (there's no top-level `image` field).
            const firstAttr =
              Array.isArray(product.attributes) && product.attributes.length > 0
                ? product.attributes[0]
                : null;

            const imageUrl = firstAttr?.image_url || FALLBACK_IMG;

            const hasOffer =
              product.offerPrice &&
              Number(product.offerPrice) < Number(product.price);

            return (
              <div key={product.id} className="homeproduct-card">
                {product.isNewArrival && <span className="badge-new">NEW</span>}

                <div className="image-wrap">
                  <img
                    src={imageUrl}
                    alt={product.name || "Shirt"}
                    width={350}
                    height={500}
                    className="product-image"
                  />
                  <div className="hover-overlay">
                    <Link to={`/product/${product.id}`}>
                      <button className="view-product-btn">View Product</button>
                    </Link>
                  </div>
                </div>

                <div className="product-infos">
                  <h3>{product.name}</h3>
                  {hasOffer ? (
                    <p className="price">
                      <span className="price-offer">
                        {formatPrice(product.offerPrice)}
                      </span>{" "}
                      <span className="og-price">
                        {formatPrice(product.price)}
                      </span>
                    </p>
                  ) : (
                    <p className="price">{formatPrice(product.price)}</p>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="state-msg">No shirts available at the moment.</p>
        )}
      </div>

      {/* <div className="view-all-wrap">
        <Link to="/product" className="pill-btn">
          View Full Boutique →
        </Link>
      </div> */}

      {/* Shop By Style — 10 items (all -> /product) */}
      <div className="wrap">
        <div className="section-heading">
          <span className="eyebrow">Find Your Fit</span>
          <h2>Shop By Style</h2>
          <div className="ornament">
            <span className="ornament-line" />
            <span className="ornament-dot">✦</span>
            <span className="ornament-line" />
          </div>
        </div>

        <div className="homeproduct-grid grid-5">
          {productss.map((item) => (
            <div key={item.id} className="homeproduct-card card-border">
              <div className="image-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  width={350}
                  height={500}
                  className="product-image"
                />
                <div className="hover-overlay">
                  <Link to={item.to}>
                    <button className="view-product-btn">View Product</button>
                  </Link>
                </div>
              </div>

              <div className="product-infos">
                <h3>{item.name}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* <div className="view-all-wrap">
          <Link to="/product" className="pill-btn">
            View Full Boutique →
          </Link>
        </div> */}
      </div>

      {/* Our Bestsellers — 10 items */}
      {/* Our Bestsellers — live API data */}
      <div className="wrap">
        <div className="section-heading">
          <span className="eyebrow">Customer Favorites</span>
          <h2>Our Bestsellers</h2>
          <div className="ornament">
            <span className="ornament-line" />
            <span className="ornament-dot">✦</span>
            <span className="ornament-line" />
          </div>
        </div>

        <div className="homeproduct-grid grid-5">
          {bestsellersLoading ? (
            <p className="state-msg">Loading products...</p>
          ) : bestsellers.length > 0 ? (
            bestsellers.map((product) => {
              const imageUrl = product.image_url || FALLBACK_IMG;

              const hasOffer =
                product.offerPrice &&
                Number(product.offerPrice) < Number(product.price);

              return (
                <div key={product.id} className="homeproduct-card">
                  {product.isNewArrival && <span className="badge-new">NEW</span>}

                  <div className="image-wrap">
                    <img
                      src={imageUrl}
                      alt={product.name || "Shirt"}
                      width={350}
                      height={500}
                      className="product-image"
                    />
                    <div className="hover-overlay">
                      <Link to={`/product/${product.id}`}>
                        <button className="view-product-btn">View Product</button>
                      </Link>
                    </div>
                  </div>

                  <div className="product-infos">
                    <h3>{product.name}</h3>
                    {hasOffer ? (
                      <p className="price">
                        <span className="price-offer">
                          {formatPrice(product.offerPrice)}
                        </span>{" "}
                        <span className="og-price">
                          {formatPrice(product.price)}
                        </span>
                      </p>
                    ) : (
                      <p className="price">{formatPrice(product.price)}</p>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="state-msg">No Bestsellers available at the moment.</p>
          )}
        </div>
      </div>

      {/* Dual banner — Half Sleeve / Full Sleeve */}
      <div className="banner-duo">
        <div
          className="banner-card"
          style={{ backgroundImage: `url(${BANNER_IMG.halfSleeve})` }}
        >
          <div className="banner-contents">
            <span className="banner-eyebrow">Collection</span>
            <h3>Half Sleeve</h3>
            <p>Light, fresh shirts for warm days. Sizes 36 to 44.</p>
            <Link to="/product" className="banner-btn">
              Discover
            </Link>
          </div>
        </div>

        <div
          className="banner-card"
          style={{ backgroundImage: `url(${BANNER_IMG.fullSleeve})` }}
        >
          <div className="banner-contents">
            <span className="banner-eyebrow">Collection</span>
            <h3>Full Sleeve</h3>
            <p>Sharp shirts for work and functions. Sizes 36 to 44.</p>
            <Link to="/product" className="banner-btn">
              Discover
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeProduct;