import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="about-page">
      <p className="small-title">OUR STORY</p>

      <h1>
        Where Luxury Meets <span>Elegance</span>
      </h1>

      <p>
        Welcome to our exclusive luxury collection. We bring
        together sophisticated fashion, iconic timepieces and
        high-performance automobiles in one premium experience.
      </p>

      <p>
        Every product in our collection represents style,
        quality, performance and timeless luxury.
      </p>

      <Link to="/" className="back-btn">
        ← Explore Collection
      </Link>
    </div>
  );
}

export default About;