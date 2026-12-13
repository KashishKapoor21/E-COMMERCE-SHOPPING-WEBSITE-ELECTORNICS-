
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
const img = (path) => import.meta.env.BASE_URL + path;
function Home() {
  const { addToCart } = useCart();

const slides = [
  { name: "Smartphones", image: img("images/phone.jpeg") },
  { name: "Laptops", image: img("images/laptop.jpeg") },
  { name: "Televisions", image: img("images/tv.jpeg") },
  { name: "Audio", image: img("images/headphones.jpeg") },
  { name: "Cameras", image: img("images/camera.jpeg") },
  { name: "Wearables", image: img("images/smartwatch.jpeg") }
];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
  if (window.location.hash) {
    const sectionId = window.location.hash.substring(1);

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth"
      });
    }, 200);
  }
}, []);

useEffect(() => {
  const timer = setInterval(() => {
    setActiveSlide((previous) =>
      (previous + 1) % slides.length
    );
  }, 3000);

  return () => clearInterval(timer);
}, [slides.length]);


  const categories = [
    { number: "01", name: "Smartphones", description: "Latest mobile technology",link: "/products?category=Smartphones" },
    { number: "02", name: "Laptops", description: "Power for work and play", link: "/products?category=Laptops" },
    { number: "03", name: "Headphones", description: "Immersive sound experience", link: "/products?category=Headphones" },
    { number: "04", name: "Earbuds", description: "True wireless freedom", link: "/products?category=Earbuds" },
    { number: "05", name: "Smartwatches", description: "Stay connected on the go", link: "/products?category=Smartwatches" },
    { number: "06", name: "Fitness Trackers", description: "Monitor your health and fitness", link: "/products?category=Fitness Trackers" }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro",
      category: "Smartphones",
      price: 129999,
      image: img("images/phone.jpeg"),  
      badge: "POPULAR"
    },
    {
      id: 5,
      name: "MacBook Air M3",
      category: "Laptops",
      price: 114900,
      image: img("images/laptop.jpeg"),
      badge: "NEW"
    },
    {
      id: 9,
      name: "Sony WH-1000XM5",
      category: "Headphones",
      price: 29990,
      image: img("images/headphones.jpeg"),
      badge: "BEST SELLER"
    },
    {
      id: 13,
      name: "Apple Watch Series 10",
      category: "Smartwatches",
      price: 46900,
     image: img("images/smartwatch.jpeg"),
      badge: "NEW"
    }
  ];

  
  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-left">
          <div className="eyebrow">PREMIUM ELECTRONICS</div>

          <h1>
            Technology
            <br />
            <span>worth having</span>
          </h1>

          <p>
            Discover smartphones, laptops, TVs, audio and smart devices
            built for the way you live, work and play.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="primary-button">
              Shop Products
            </Link>

            <a href="#categories" className="secondary-button">
              View Categories
            </a>
          </div>

          <div className="hero-details">
            <div>
              <strong>500+</strong>
              <small>Products</small>
            </div>
            <div>
              <strong>50K+</strong>
              <small>Happy Customers</small>
            </div>
            <div>
              <strong>4.8/5</strong>
              <small>Customer Rating</small>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-background-circle"></div>

          <div className="hero-product-showcase">
            {slides.map((slide, index) => (
              <img
                key={slide.name}
                src={slide.image}
                alt={slide.name}
                className={`hero-product-image ${
                  activeSlide === index ? "active" : ""
                }`}
              />
            ))}
          </div>

          <div className="hero-label">
            <small>FEATURED CATEGORY</small>
            <strong>{slides[activeSlide].name}</strong>
          </div>

          <div className="hero-indicators">
            {slides.map((slide, index) => (
              <span
                key={slide.name}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
              ></span>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="section categories">
        <div className="section-top">
          <div>
            <span className="section-label">CATEGORIES</span>
            <h2>Find what you need.</h2>
          </div>

          <p>From everyday essentials to the latest innovations.</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <Link
              to={category.link}
              className="category-card"
              key={category.number}
            >
              <span className="category-number">{category.number}</span>
              <div className="category-symbol">{category.number}</div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span className="category-arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section id="featured" className="section products">
        <div className="section-top">
          <div>
            <span className="section-label">FEATURED</span>
            <h2>Trending products.</h2>
          </div>

          <Link to="/products" className="view-link">
            View all products →
          </Link>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <span className="product-badge">{product.badge}</span>
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-content">
                <span>{product.category}</span>
                <h3>{product.name}</h3>

                <div className="product-footer">
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product);
                      alert(`${product.name} added to cart!`);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SPECIAL OFFER */}
      <section id="deals" className="deal">
        <div className="deal-content">
          <span className="section-label">SPECIAL OFFER</span>

          <h2>
            Upgrade your
            <br />
            setup for less.
          </h2>

          <p>
            Save up to 40% on selected electronics
            for a limited time.
          </p>

          <Link to="/products" className="primary-button">
            Explore Products
          </Link>
        </div>

        <div className="deal-discount">
          <small>UP TO</small>
          <strong>40%</strong>
          <span>OFF</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services">
        <div>
          <strong>01</strong>
          <h3>Fast Delivery</h3>
          <p>Quick and reliable shipping.</p>
        </div>

        <div>
          <strong>02</strong>
          <h3>Secure Payments</h3>
          <p>Safe and protected checkout.</p>
        </div>

        <div>
          <strong>03</strong>
          <h3>Easy Returns</h3>
          <p>Simple return process.</p>
        </div>

        <div>
          <strong>04</strong>
          <h3>Customer Support</h3>
          <p>Help whenever you need it.</p>
        </div>
      </section>
    </main>
  );
}

export default Home;
