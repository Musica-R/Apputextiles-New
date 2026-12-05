import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import {
  calculateWholesaleTotal,
  calculateWholesaleUnitPrice,
  getWholesaleBasePrice,
  getWholesaleTier,
  WHOLESALE_MINIMUM_QUANTITY,
  WHOLESALE_TIERS,
} from "../data/wholesale";
import { FALLBACK_IMG } from "../data/images";
import "../styles/Wholesale.css";

const API_URL =
  process.env.REACT_APP_API_URL ||
  "https://mannered-firebrick-lobster-67.hostingersite.com";
const WHATSAPP_NUMBER = "918610766168";

const formatINR = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;

export default function WholesalePage() {
  const [products, setProducts] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [formError, setFormError] = useState("");
  const [whatsappLink, setWhatsappLink] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        setLoading(true);
        setLoadError("");

        const pageSize = 12;
        const firstResponse = await fetch(
          `${API_URL}/products/get-sarees?page=1&limit=${pageSize}`
        );
        if (!firstResponse.ok) throw new Error("Unable to load the wholesale catalog.");

        const firstPage = await firstResponse.json();
        if (!Array.isArray(firstPage.products)) {
          throw new Error("The catalog response was not in the expected format.");
        }

        const allProducts = [...firstPage.products];
        const totalPages = Math.max(1, Number(firstPage.totalPages) || 1);
        for (let page = 2; page <= totalPages; page += 1) {
          const response = await fetch(
            `${API_URL}/products/get-sarees?page=${page}&limit=${pageSize}`
          );
          if (!response.ok) throw new Error(`Unable to load catalog page ${page}.`);

          const data = await response.json();
          if (!Array.isArray(data.products)) {
            throw new Error(`Catalog page ${page} was not in the expected format.`);
          }
          allProducts.push(...data.products);
        }

        if (!cancelled) {
          setProducts(allProducts.filter((product) => product.status === "active"));
        }
      } catch (error) {
        console.error("Failed to load wholesale catalog:", error);
        if (!cancelled) {
          setLoadError(error.message || "Unable to load the catalog. Please try again.");
          setProducts([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  const totalQuantity = useMemo(
    () => Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0),
    [quantities]
  );
  const activeTier = getWholesaleTier(totalQuantity);
  const quoteTotal = useMemo(
    () => calculateWholesaleTotal(products, quantities),
    [products, quantities]
  );
  const remainingForMinimum = Math.max(
    0,
    WHOLESALE_MINIMUM_QUANTITY - totalQuantity
  );

  const updateQuantity = (productId, value) => {
    const quantity = Math.max(0, Math.floor(Number(value) || 0));
    setQuantities((current) => ({ ...current, [productId]: quantity }));
    setWhatsappLink("");
    setFormError("");
  };

  const handleQuoteSubmit = (event) => {
    event.preventDefault();
    setFormError("");
    setWhatsappLink("");

    if (totalQuantity < WHOLESALE_MINIMUM_QUANTITY) {
      setFormError(
        `Add at least ${WHOLESALE_MINIMUM_QUANTITY} pieces across the catalog to request a quote.`
      );
      return;
    }

    const formData = new FormData(event.currentTarget);
    const selectedProducts = products.filter(
      (product) => (quantities[product.id] || 0) > 0
    );
    const tier = getWholesaleTier(totalQuantity);
    const productLines = selectedProducts.map((product) => {
      const quantity = quantities[product.id];
      const unitPrice = calculateWholesaleUnitPrice(
        getWholesaleBasePrice(product),
        totalQuantity
      );
      return `• ${product.name} — ${quantity} pcs × ${formatINR(unitPrice)} = ${formatINR(
        quantity * unitPrice
      )}`;
    });

    const message = [
      "Hello Appu Textiles, I would like a wholesale quote.",
      `Business: ${formData.get("businessName")}`,
      `Contact: ${formData.get("contactName")}`,
      `Phone: ${formData.get("phone")}`,
      `City: ${formData.get("city")}`,
      formData.get("email") ? `Email: ${formData.get("email")}` : "",
      "",
      "Requested products:",
      ...productLines,
      "",
      `Total quantity: ${totalQuantity} pieces`,
      `Indicative tier: ${tier.discountPercent}% off`,
      `Indicative total: ${formatINR(quoteTotal)}`,
      `Notes: ${formData.get("notes") || "None"}`,
      "",
      "Please confirm final price, availability, taxes, and shipping.",
    ]
      .filter((line) => line !== "")
      .join("\n");
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsappLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="wholesale-page">
      <section className="wholesale-hero">
        <div className="wholesale-hero-inner">
          <p className="wholesale-eyebrow">Appu Textiles · Trade</p>
          <h1>Wholesale made simple</h1>
          <p>
            Stock quality menswear for your store. Choose styles and quantities,
            then send us your list for a personal quote.
          </p>
          <a className="wholesale-primary-link" href="#wholesale-catalog">
            Explore the wholesale catalog
          </a>
        </div>
      </section>

      <section className="wholesale-content" aria-labelledby="wholesale-tiers-title">
        <div className="wholesale-section-heading">
          <span>Trade pricing</span>
          <h2 id="wholesale-tiers-title">Volume price breaks</h2>
          <p>
            Mix styles to reach a tier. Indicative rates are calculated from
            current product prices; we confirm final pricing and availability
            with your quote.
          </p>
        </div>

        <div className="wholesale-tier-grid">
          {WHOLESALE_TIERS.map((tier) => (
            <article
              className={`wholesale-tier-card${
                activeTier?.minimumQuantity === tier.minimumQuantity ? " active" : ""
              }`}
              key={tier.minimumQuantity}
            >
              <span>{tier.label}</span>
              <strong>{tier.discountPercent}% off</strong>
              <small>Indicative product price</small>
            </article>
          ))}
        </div>

        <div className="wholesale-order-note">
          <strong>Minimum order: {WHOLESALE_MINIMUM_QUANTITY} pieces</strong>
          <span>Mix sizes and styles. Submit your list to receive a confirmed quote.</span>
        </div>

        <section
          className="wholesale-catalog"
          id="wholesale-catalog"
          aria-labelledby="wholesale-catalog-title"
        >
          <div className="wholesale-catalog-heading">
            <div>
              <span className="wholesale-eyebrow">For retailers &amp; resellers</span>
              <h2 id="wholesale-catalog-title">Wholesale catalog</h2>
            </div>
            <Link to="/product">Browse the retail collection</Link>
          </div>

          {loading && <p className="wholesale-state">Loading catalog…</p>}
          {!loading && loadError && (
            <p className="wholesale-state wholesale-error" role="alert">
              {loadError}
            </p>
          )}
          {!loading && !loadError && products.length === 0 && (
            <p className="wholesale-state">No products are available right now.</p>
          )}

          {!loading && !loadError && products.length > 0 && (
            <>
              <div className="wholesale-product-grid">
                {products.map((product) => {
                  const quantity = quantities[product.id] || 0;
                  const tierPrice = calculateWholesaleUnitPrice(
                    getWholesaleBasePrice(product),
                    totalQuantity
                  );
                  const image =
                    product.attributes?.find((attribute) => attribute.image_url)
                      ?.image_url || FALLBACK_IMG;

                  return (
                    <article className="wholesale-product-card" key={product.id}>
                      <img src={image} alt={product.name} loading="lazy" />
                      <div className="wholesale-product-info">
                        <h3>{product.name}</h3>
                        <p>
                          {activeTier
                            ? `${formatINR(tierPrice)} / piece at this tier`
                            : `${formatINR(getWholesaleBasePrice(product))} base price / piece`}
                        </p>
                        <div className="wholesale-qty">
                          <span className="wholesale-qty-label">Quantity</span>
                          <div className="wholesale-qty-stepper">
                            <button
                              type="button"
                              className="wholesale-qty-btn"
                              aria-label={`Decrease quantity for ${product.name}`}
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              disabled={quantity <= 0}
                            >
                              −
                            </button>
                            <input
                              type="number"
                              inputMode="numeric"
                              min="0"
                              step="1"
                              value={quantity}
                              aria-label={`Quantity for ${product.name}`}
                              onChange={(event) =>
                                updateQuantity(product.id, event.target.value)
                              }
                            />
                            <button
                              type="button"
                              className="wholesale-qty-btn"
                              aria-label={`Increase quantity for ${product.name}`}
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <section className="wholesale-quote" id="wholesale-quote">
                <div className="wholesale-quote-summary">
                  <span className="wholesale-eyebrow">Your selection</span>
                  <h2>Request a wholesale quote</h2>
                  <p>
                    {totalQuantity} pieces selected
                    {activeTier
                      ? ` · ${activeTier.discountPercent}% indicative discount`
                      : ` · Add ${remainingForMinimum} more to reach the minimum`}
                  </p>
                  <strong className="wholesale-total">
                    Indicative total: {formatINR(quoteTotal)}
                  </strong>
                  <small>
                    Final price, stock, taxes, and shipping are confirmed by our team.
                  </small>
                </div>

                <form className="wholesale-quote-form" onSubmit={handleQuoteSubmit}>
                  <label>
                    Business name
                    <input name="businessName" autoComplete="organization" required />
                  </label>
                  <label>
                    Contact person
                    <input name="contactName" autoComplete="name" required />
                  </label>
                  <label>
                    Phone / WhatsApp
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      pattern="[0-9+() -]{8,16}"
                      title="Enter a valid phone number."
                      required
                    />
                  </label>
                  <label>
                    City
                    <input name="city" autoComplete="address-level2" required />
                  </label>
                  <label className="wholesale-form-wide">
                    Email (optional)
                    <input name="email" type="email" autoComplete="email" />
                  </label>
                  <label className="wholesale-form-wide">
                    Notes (optional)
                    <textarea
                      name="notes"
                      rows="3"
                      placeholder="Preferred sizes, colors, delivery questions…"
                    />
                  </label>
                  {formError && (
                    <p className="wholesale-form-error wholesale-form-wide" role="alert">
                      {formError}
                    </p>
                  )}
                  <button
                    className="wholesale-submit wholesale-form-wide"
                    type="submit"
                    disabled={totalQuantity < WHOLESALE_MINIMUM_QUANTITY}
                  >
                    <FaWhatsapp aria-hidden="true" />
                    Send quote request on WhatsApp
                  </button>
                  {whatsappLink && (
                    <p className="wholesale-form-hint wholesale-form-wide">
                      WhatsApp should open in a new tab. If it didn’t,{" "}
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        open your quote request here
                      </a>
                      .
                    </p>
                  )}
                </form>
              </section>
            </>
          )}
        </section>
      </section>
    </main>
  );
}