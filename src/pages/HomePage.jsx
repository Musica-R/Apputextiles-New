import React from "react";
import { Link } from "react-router-dom";
import Cart from "../components/Cart";
import Contact from "../components/Contact";
import HeroMain from "../components/HomeNain";
import ProductCards from "../components/HomeProduct";
import "../styles/WholesaleBanner.css";
// import MobileArrow from "../components/MobileArrow";

export default function HomePage() {

  return (
    <>
      <HeroMain />
      <section className="wholesale-home-banner" aria-labelledby="wholesale-home-title">
        <div>
          <span>For retailers and resellers</span>
          <h2 id="wholesale-home-title">Looking to buy in bulk?</h2>
          <p>Explore wholesale pricing and request a tailored quote for your store.</p>
        </div>
        <Link to="/wholesale">Explore wholesale</Link>
      </section>
      <ProductCards/>
      <Contact />
      <Cart />
      {/* <MobileArrow /> */}
    </>
  );
}
