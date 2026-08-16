import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "YSL Heel",
    price: "$1,200",
    image: require("../images/heel.jpg"),
    category: "Luxury Fashion",
    description:
      "An elegant YSL-inspired luxury heel crafted for sophisticated style and timeless fashion.",
    details:
      "Designed for special occasions with a premium finish, elegant shape and sophisticated luxury aesthetic.",
  },
  {
    id: 2,
    name: "Rolex Watch",
    price: "$14,300,000",
    image: require("../images/watch.jpg"),
    category: "Luxury Timepiece",
    description:
      "A premium luxury watch featuring a sophisticated design and timeless appearance.",
    details:
      "A statement timepiece created for those who appreciate exceptional luxury and elegant craftsmanship.",
  },
  {
    id: 3,
    name: "BMW M5",
    price: "$178,000",
    image: require("../images/car.jpg"),
    category: "Luxury Automobile",
    description:
      "A powerful BMW M5 combining high performance, luxury, comfort and sporty design.",
    details:
      "The BMW M5 delivers an impressive combination of thrilling performance, premium comfort and unmistakable road presence.",
  },
];

function ProductDetail() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!product) {
    return (
      <div className="not-found">
        <h1>Product Not Found</h1>

        <Link to="/" className="back-btn">
          ← Back to Collection
        </Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
  };

  return (
    <div className="detail-page">

      {/* PRODUCT IMAGE */}
      <div className="detail-image">
        <img
          src={product.image}
          alt={product.name}
        />
      </div>

      {/* PRODUCT DETAILS */}
      <div className="detail-content">

        <p className="product-number">
          0{product.id} — {product.category}
        </p>

        <h1>{product.name}</h1>

        <div className="gold-line"></div>

        <h2>{product.price}</h2>

        <p className="main-description">
          {product.description}
        </p>

        <p className="extra-description">
          {product.details}
        </p>

        {/* BUTTONS */}
        {!showForm && !submitted && (
          <div className="detail-actions">

            <button
              className="buy-btn"
              onClick={() => setShowForm(true)}
            >
              Inquire Now
            </button>

            <Link
              to="/"
              className="back-btn"
            >
              ← Back to Collection
            </Link>

          </div>
        )}

        {/* INQUIRY FORM */}
        {showForm && !submitted && (
          <div className="inquiry-wrapper">

            <form
              className="inquiry-form"
              onSubmit={handleSubmit}
            >

              <h3>Product Inquiry</h3>

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
              />

              <textarea
                rows="4"
                placeholder={`I am interested in ${product.name}`}
                required
              ></textarea>

              <button
                type="submit"
                className="buy-btn"
              >
                Submit Inquiry
              </button>

            </form>

            <button
              className="cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {submitted && (
          <div className="success-message">

            <h3>Thank You!</h3>

            <p>
              Your inquiry for{" "}
              <strong>{product.name}</strong>{" "}
              has been received.
            </p>

            <Link
              to="/"
              className="back-btn"
            >
              ← Back to Collection
            </Link>

          </div>
        )}

      </div>
    </div>
  );
}

export default ProductDetail;