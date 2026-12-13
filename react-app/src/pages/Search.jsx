
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Search() {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const quickSearches = [
    "Smartphones",
    "Laptops",
    "Accessories",
    "Audio",
    "Cameras",
    "Wearables"
  ];

  function performSearch(value = query) {
    const searchValue = value.trim();

    if (!searchValue) {
      setMessage("Please enter a product or category.");
      return;
    }

    navigate(`/products?search=${encodeURIComponent(searchValue)}`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    performSearch();
  }

  function handleQuickSearch(category) {
    setQuery(category);
    performSearch(category);
  }

  return (
    <main className="electromart-search-page">
      <div className="electromart-search-box">

        <div className="search-small-heading">
          EXPLORE ELECTROMART
        </div>

        <h1>
          Find your <span>technology.</span>
        </h1>

        <p>
          Search smartphones, laptops, TVs, audio devices
          and everything you need in one place.
        </p>

        <form className="electromart-search-bar" onSubmit={handleSubmit}>
          <input
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setMessage("");
            }}
            placeholder="What are you looking for?"
            aria-label="Search products"
          />

          <button type="submit" aria-label="Search">
            🔍
          </button>
        </form>

        {message && (
          <div className="search-error">
            {message}
          </div>
        )}

        <div className="quick-title">
          QUICK SEARCH
        </div>

        <div className="electromart-quick-search">
          {quickSearches.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => handleQuickSearch(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <Link to="/" className="search-back-home">
          ← Back to Home
        </Link>

      </div>
    </main>
  );
}

export default Search;
