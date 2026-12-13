import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const aliases = {
  audio: ["headphones", "earbuds"],
  wearables: ["smartwatches", "fitness"],
  "fitness trackers": ["fitness"],
  smartwatch: ["smartwatches"],
  phones: ["smartphones"],
  laptop: ["laptops"],
  camera: ["cameras"],
  accessory: ["accessories"]
};

function Products() {
  const [params] = useSearchParams();
  const category = (params.get("category") || "").trim().toLowerCase();
  const search = (params.get("search") || "").trim().toLowerCase();

  const terms = (value) => [value, ...(aliases[value] || [])];

  const filtered = products.filter((product) => {
    const productCategory = product.category.toLowerCase();

    if (category) {
      const matches = terms(category).some(
        (term) => productCategory === term || productCategory.startsWith(term)
      );
      if (!matches) return false;
    }

    if (search) {
      const text = `${product.name} ${product.category} ${product.description} ${product.badge}`.toLowerCase();
      const matches = terms(search).some((term) => text.includes(term));
      if (!matches) return false;
    }

    return true;
  });

  return (
    <main className="section">
      <span className="section-label">
        {category || search ? "RESULTS" : "ALL PRODUCTS"}
      </span>
      <h2>
        {category
          ? params.get("category")
          : search
          ? `Results for "${params.get("search")}"`
          : "Our Products"}
      </h2>

      {filtered.length === 0 ? (
        <p>No products found.</p>
      ) : (
        <div className="product-grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default Products;
