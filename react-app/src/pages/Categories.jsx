
import { Link } from "react-router-dom";

function Categories() {
  const categories = [
    { name: "Smartphones", description: "Explore the latest smartphones." },
    { name: "Laptops", description: "Powerful laptops for work and study." },
    { name: "Audio", description: "Enjoy your favourite audio." },
    { name: "Wearables", description: "Smart technology for everyday life." },
    { name: "Cameras", description: "Capture your special moments." },
    { name: "Accessories", description: "Useful accessories for your devices." }
  ];

  return (
    <main className="section">
      <span className="section-label">BROWSE BY TYPE</span>
      <h2>Product Categories</h2>

      <div className="category-grid">
        {categories.map((category, index) => (
          <Link
            to={`/products?category=${encodeURIComponent(category.name)}`}
            className="category-card"
            key={category.name}
          >
            <span className="category-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <h3>{category.name}</h3>
            <p>{category.description}</p>
            <span className="category-arrow">→</span>
          </Link>
        ))}
      </div>
    </main>
  );
}

export default Categories;
