
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

// Available categories

const categories = [
  "All",
  "Smartphones",
  "Laptops",
  "Audio",
  "Wearables",
  "Cameras",
  "Accessories"
];

const categoryMap = {
  All: [],
  Smartphones: ["Smartphones"],
  Laptops: ["Laptops"],
  Audio: ["Headphones", "Earbuds"],
  Wearables: ["Smartwatches", "Fitness"],
  Cameras: ["Cameras"],
  Accessories: ["Accessories"]
};

function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  // Selected category from URL
  const selectedCategory = categories.includes(
    searchParams.get("category")
  )
    ? searchParams.get("category")
    : "All";

  // Search and category filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchText = search.trim().toLowerCase();

      // Match product name, subcategory or main category
      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText) ||
        Object.entries(categoryMap).some(
          ([category, subcategories]) =>
            category !== "All" &&
            category.toLowerCase().includes(searchText) &&
            subcategories.includes(product.category)
        );

      // Match selected dropdown category
      const matchesCategory =
        selectedCategory === "All" ||
        categoryMap[selectedCategory].includes(
          product.category
        );

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  // Handle category dropdown
  function handleCategoryChange(event) {
    const value = event.target.value;

    const params = new URLSearchParams(searchParams);

    if (value === "All") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    setSearchParams(params);
  }

  return (
    <main className="section">
      <div className="section-top">
        <div>
          <span className="section-label">
            OUR COLLECTION
          </span>

          <h2>Explore Products</h2>

          <p>
            Find the right technology for your everyday needs.
          </p>
        </div>
      </div>

      <div className="products-controls">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found. Try another search.</p>
        )}
      </div>
    </main>
  );
}

export default Products;
