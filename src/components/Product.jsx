import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "YSL Heel",
    price: "$1,200",
    image: require("../images/heel.jpg"),
    description:
      "An elegant YSL-inspired luxury heel crafted for sophisticated style and timeless fashion.",
  },
  {
    id: 2,
    name: "Rolex Watch",
    price: "$14,300,000",
    image: require("../images/watch.jpg"),
    description:
      "A premium luxury watch featuring a sophisticated black and silver design with an iconic appearance.",
  },
  {
    id: 3,
    name: "BMW M5",
    price: "$178,000",
    image: require("../images/car.jpg"),
    description:
      "A powerful BMW M5 combining high performance, luxury, comfort and an aggressive sporty design.",
  },
];

function Product() {
  return (
    <div className="product-page">
      <div className="hero-content">
        <p className="small-title">THE LUXURY COLLECTION</p>

        <h1>
          Luxury Beyond <span>Limits</span>
        </h1>

        <p className="hero-text">
          Discover our exclusive collection of fashion, watches
          and high-performance automobiles.
        </p>
      </div>

      <div className="product-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <div className="image-box">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="card-content">
              <p className="product-number">
                0{product.id} — EXCLUSIVE
              </p>

              <h2>{product.name}</h2>

              <p className="description">
                {product.description}
              </p>

              <div className="price-row">
                <h3>{product.price}</h3>

                <Link
                  to={`/product/${product.id}`}
                  className="details-btn"
                >
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Link to="/about" className="about-btn">
        About Our Collection
      </Link>
    </div>
  );
}

export default Product;