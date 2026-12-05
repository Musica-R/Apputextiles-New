import { Link } from "react-router-dom";
import "../styles/whyshophub.css";
import { FALLBACK_IMG } from "../data/images";

export default function WhyShopHub() {
  const features = [
    {
      title: "Fast Delivery",
      desc: "Your shirts packed neatly and sent to your door.",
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
      title: "Easy Returns",
      desc: "7-day hassle-free return and exchange policy.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12a8 8 0 1 1 2.6 5.9" strokeLinecap="round" />
          <path d="M4 12V7m0 5h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Secure Payments",
      desc: "100% secure payments with trusted payment gateways.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: "Premium Quality",
      desc: "Carefully chosen fabrics and neat stitching in every shirt.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4L12 2z" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const textileHighlights = [
    "Plain, checked & printed shirts",
    "White linen & colour plain linen",
    "Half & full sleeve, sizes 36–44",
    "Neat stitching, lasting finish",
  ];

  const textileImages = [
    { src: "/ass/home1.jpg", alt: "White shirt fabric" },
    { src: "/ass/home2.jpg", alt: "Checked shirt fabric" },
    { src: "/ass/home3.jpg", alt: "Blue shirt fabric" },
  ];

  const onImgError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMG;
  };

  return (
    <section className="why-shophub">
      <div className="why-container">
        <div className="why-con">
          <span className="why-eyebrow">The Blue Star Promise</span>
          <h2 className="why-title">Why Shop From Blue Star Mens Wear?</h2>
          <div className="why-ornament">
            <span className="why-ornament-line" />
            <span className="why-ornament-dot">✦</span>
            <span className="why-ornament-line" />
          </div>
          <p className="why-subtitle">
            Shirt shopping you can trust — quality, comfort and the right fit in sizes 36 to 44.
          </p>
        </div>

        <div className="why-grid">
          {features.map((item, index) => (
            <div className="why-card" key={index}>
              <div className="why-icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        {/* ===== ABOUT OUR TEXTILES — image collage + overview ===== */}
        <div className="why-textile">
          <div className="why-textile-media">
            <div className="why-textile-img why-textile-img--main">
              <img src={textileImages[0].src} alt={textileImages[0].alt} loading="lazy" onError={onImgError} />
            </div>
            <div className="why-textile-img why-textile-img--top">
              <img src={textileImages[1].src} alt={textileImages[1].alt} loading="lazy" onError={onImgError} />
            </div>
            <div className="why-textile-img why-textile-img--bottom">
              <img src={textileImages[2].src} alt={textileImages[2].alt} loading="lazy" onError={onImgError} />
            </div>
            <span className="why-textile-badge">
              Appu Textiles
              <small>Kolathur · Salem</small>
            </span>
          </div>

          <div className="why-textile-body">
            <span className="why-textile-eyebrow">About Our Textiles</span>
            <h3 className="why-textile-title">Fabrics That Feel Good All Day</h3>
            <span className="why-textile-rule" />
            <p className="why-textile-text">
              Appu Textiles is the home of Blue Star Mens Wear in Kolathur, Salem.
              We bring together shirt fabrics that feel good all day — soft cotton
              plains, bold checks, lively prints and breathable linen — stitched
              neatly and finished to hold their shape wash after wash.
            </p>
            <ul className="why-textile-tags">
              {textileHighlights.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <Link to="/product" className="why-textile-btn">Explore Our Shirts</Link>
          </div>
        </div>
      </div>
    </section>
  );
}