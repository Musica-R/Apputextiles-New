import { Link } from "react-router-dom";
import "../styles/About.css";
import { img } from "../data/images";

/* ===== OUR OFFERINGS — the two sleeve styles we sell ===== */
const offerings = [
  {
    name: "Half Sleeve Shirts",
    tag: "Light & Easy",
    src: "/ass/Shirt1.jpg",
    desc: "Light, breathable half sleeve shirts for warm days, daily work and relaxed outings, available in sizes 36, 38, 40, 42 and 44.",
    link: "/product",
    cta: "Shop Half Sleeve",
  },
  {
    name: "Full Sleeve Shirts",
    tag: "Sharp & Smart",
    src: "/ass/Shirt2.jpg",
    desc: "Neat full sleeve shirts for office, functions and festive days, available in sizes 36, 38, 40, 42 and 44.",
    link: "/product",
    cta: "Shop Full Sleeve",
  },
];

/* ===== OUR GALLERY — a look at the shirts ===== */
const gallery = [
  {
    src: "/ass/5.jpeg",
    alt: "Model wearing a crisp white shirt",
    caption: "Crisp Whites",
  },
  {
    src: "/ass/6.jpeg",
    alt: "Model wearing a checked shirt",
    caption: "Everyday Checks",
  },
  {
    src: "/ass/7.jpeg",
    alt: "Model wearing a blue shirt",
    caption: "Cool Blues",
  },
  {
    src: "/ass/8.jpeg",
    alt: "Model wearing a black shirt",
    caption: "Smart Blacks",
  },
];

export default function About() {
  return (
    <>
      {/* ===== OUR STORY — image left, content right ===== */}
      <section className="about-story">
        <div className="about-story-media">
         
          <div className="about-frame">
            <img
              src="/ass/banner1.webp"
              alt="Blue Star Mens Wear shirt"
              loading="lazy"
            />
          </div>
          <span className="about-frame-thread" aria-hidden="true"></span>
        </div>

        <div className="about-story-content">
          <span className="about-eyebrow">Appu Textiles</span>
          <h1 className="about-title">
            Blue Star <br />
            <span>Mens Wear</span>
          </h1>
          <span className="about-divider"></span>

          <p className="about-desc">
            Appu Textiles, based in Kolathur, Mettur Taluk, Salem, brings you
            Blue Star Mens Wear — a shirt store made only for men. We keep our
            range simple and focused: good shirts, in half sleeve and full
            sleeve, in the sizes most men actually wear.
          </p>
          <p className="about-desc">
            Every shirt is picked for its fabric, stitching and finish, so what
            you order online is just what you would choose standing in the shop.
          </p>

          <div className="about-highlights">
            <div className="about-highlight">
              <span className="about-highlight-num">36–44</span>
              <span className="about-highlight-label">Shirt sizes available</span>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-num">2</span>
              <span className="about-highlight-label">Sleeve styles</span>
            </div>
            <div className="about-highlight">
              <span className="about-highlight-num">GST</span>
              <span className="about-highlight-label">Registered business</span>
            </div>
          </div>

          <div className="about-story-actions">
            <Link to="/product" className="about-btn-primary">Explore Our Shirts</Link>
          </div>
        </div>
      </section>

      {/* ===== WHAT WE SELL — half & full sleeve ===== */}
      <section className="about-offerings">
        <div className="about-offerings-heading">
          <span className="about-eyebrow">What We Sell</span>
          <h2 className="about-section-title">Two Sleeves, One Standard</h2>
          <p className="about-section-subtitle">
            We stick to shirts for men, so every piece gets our full attention.
          </p>
        </div>

        <div className="about-offerings-grid">
          {offerings.map((item) => (
            <div className="about-offer-card" key={item.name}>
              <div className="about-offer-media">
                <img src={item.src} alt={item.name} loading="lazy" />
                <span className="about-offer-tag">{item.tag}</span>
              </div>
              <h3 className="about-offer-name">{item.name}</h3>
              <p className="about-offer-desc">{item.desc}</p>
              <Link to={item.link} className="about-offer-link">
                {item.cta}
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ===== OUR GALLERY ===== */}
      <section className="about-gallery">
        <div className="about-gallery-heading">
          <span className="about-eyebrow">A Look At The Range</span>
          <h2 className="about-section-title">Our Gallery</h2>
          <p className="about-section-subtitle">
            A few shirts from the Blue Star Mens Wear collection.
          </p>
        </div>

        <div className="about-gallery-grid">
          {gallery.map((item) => (
            <div className="about-gallery-item" key={item.caption}>
              <img src={item.src} alt={item.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      {/* ===== VISIT THE SHOP — location ===== */}
      <section className="about-visit">
        <div className="about-visit-content">
          <span className="about-eyebrow">Visit Us</span>
          <h2 className="about-section-title">Come, Try The Fit In Person</h2>
          <p className="about-section-subtitle about-visit-copy">
            Walk in, pick your size from 36 to 44 and choose between half
            sleeve and full sleeve. We will help you find the right shirt.
          </p>

          <ul className="about-visit-details">
            <li>
              <span className="about-visit-label">Business</span>
              <span>Appu Textiles — Blue Star Mens Wear</span>
            </li>
            <li>
              <span className="about-visit-label">Address</span>
              <span>15-6-6A, Mariamman Kovil Street, Kolathur – 636 303, Mettur Tk., Salem Dt.</span>
            </li>
            <li>
              <span className="about-visit-label">Phone</span>
              <span>99949 76200 / 73583 30988</span>
            </li>
            <li>
              <span className="about-visit-label">GST Number</span>
              <span>33AVVPD8682M1ZQ</span>
            </li>
          </ul>

          <a
            href="https://www.google.com/maps/search/?api=1&query=15-6-6A%2C+Mariamman+Kovil+Street%2C+Kolathur+636303%2C+Mettur%2C+Salem%2C+Tamil+Nadu"
            target="_blank"
            rel="noopener noreferrer"
            className="about-btn-secondary about-visit-btn"
          >
            Get Directions
          </a>
        </div>

        <div className="about-visit-map">
          <iframe
            title="Shop location map"
            src="https://maps.google.com/maps?q=Mariamman%20Kovil%20Street%2C%20Kolathur%20636303%2C%20Mettur%2C%20Salem%2C%20Tamil%20Nadu&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          ></iframe>
        </div>
      </section>
    </>
  );
}
