import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import { Link } from "react-router-dom";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "../styles/HomeMain.css";
import { HERO_SLIDES, CATEGORY_IMG } from "../data/images";

const heroSlides = [
  {
    src: HERO_SLIDES[0],
    alt: "Model wearing a crisp white men's shirt",
    badge: "New Arrivals",
    title: "Shirts That",
    titleAccent: "Define Your Style",
    desc: "Half sleeve and full sleeve shirts in sizes 36 to 44, picked for everyday comfort and a sharp finish.",
  },
  {
    src: HERO_SLIDES[1],
    alt: "Model wearing a black men's shirt",
    badge: "Full Sleeve",
    title: "Dressed Sharp,",
    titleAccent: "Every Single Day",
    desc: "Full sleeve shirts for work, functions and weekends, cut to fit sizes 36, 38, 40, 42 and 44.",
  },
  {
    src: HERO_SLIDES[2],
    alt: "Model wearing a checked men's shirt",
    badge: "Half Sleeve",
    title: "Easy Comfort,",
    titleAccent: "Good Looks",
    desc: "Light half sleeve shirts that stay fresh through the day. Blue Star Mens Wear by Appu Textiles.",
  },
];

/* ===== SHOP-BY-CATEGORY (shirts only) =====
   Every category opens the shirts shop at /product */
const categories = [
  { name: "Half Sleeve Shirts", to: "/product", src: "/ass/new1.jpg"},
  { name: "Full Sleeve Shirts", to: "/product", src: "/ass/new2.jpg" },
  { name: "Formal Shirts", to: "/product", src: "/ass/new3.jpg" },
  { name: "Casual Shirts", to: "/product", src: "/ass/new4.jpg" },
  { name: "Check Shirts", to: "/product", src: "/ass/new5.jpg" },
  { name: "Plain Shirts", to: "/product", src: "/ass/new6.jpg" },
  { name: "Premium Shirts", to: "/product", src: "/ass/new7.jpg" },
];

export default function MainHero() {
  const bgRef = useRef(null);

  // Parallax: background banner moves slower than the page scroll
  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return;
      const offset = window.scrollY * 0.25; // tweak speed here
      bgRef.current.style.transform = `translateY(${offset}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <section className="main-hero">

        {/* BACKGROUND + TEXT SLIDER — each slide carries its own copy,
            so text changes together with the model/shirt shown */}
        <div className="hero-bg-slider" ref={bgRef}>
          <Swiper
            modules={[Autoplay, EffectFade, Pagination, Navigation]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl: ".hero-nav-prev",
              nextEl: ".hero-nav-next",
            }}
            loop
            className="main-swiper"
          >
            {heroSlides.map((slide) => (
              <SwiperSlide className="main-slide" key={slide.src}>
                <img src={slide.src} alt={slide.alt} loading="eager" />

                {/* per-slide gradient so the model stays clear on the left
                    and the text stays legible on the right */}
                <div className="hero-overlay"></div>

                <div className="main-hero-container">
                  <div className="main-hero-text">
                    <span className="hero-badge">⭐ {slide.badge}</span>

                    <h1 className="main-hero-title">
                      {slide.title} <br />
                      <span>{slide.titleAccent}</span>
                    </h1>

                    <span className="hero-divider"></span>

                    <p className="main-hero-desc">{slide.desc}</p>

                    <div className="main-hero-actions">
                      <Link to="/product" className="btn-primary">Shop Now</Link>
                      <Link to="/contact" className="btn-secondary">Contact Us</Link>
                    </div>

                    <div className="hero-trust">
                      Sizes 36–44 &nbsp;|&nbsp; Half &amp; Full Sleeve &nbsp;|&nbsp; Secure Payment
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom round nav arrows, styled like the reference site */}
          <button className="hero-nav hero-nav-prev" aria-label="Previous slide">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="hero-nav hero-nav-next" aria-label="Next slide">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

      </section>

      {/* ===== SHOP BY CATEGORY ===== */}
      <section id="categories" className="category-section">
        <div className="category-heading">
          <span className="category-eyebrow">Curated For You</span>
          <h2 className="category-title">Shop by Category</h2>
          <p className="category-subtitle">
            Half sleeve or full sleeve, formal or casual — find the shirt that fits your day.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link
              to={cat.to}
              className="category-item"
              key={cat.name}
            >
              <span className="category-circle">
                <img src={cat.src} alt={cat.name} loading="lazy" />
              </span>
              <span className="category-label">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}