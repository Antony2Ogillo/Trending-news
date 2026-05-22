import React, { useState, useEffect } from "react";
import "./App.css";
import NewsCard from "./components/NewsCard";
import FilterBar from "./components/FilterBar";
import Header from "./components/Header";

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    language: "en",
    country: "",
    category: "",
    page_number: 1,
    page_size: 30,
  });
  const [totalArticles, setTotalArticles] = useState(0);

  const fetchNews = async (newFilters = filters) => {
    setLoading(true);
    setError(null);
    try {
      const queryParams = new URLSearchParams();
      Object.entries(newFilters).forEach(([key, value]) => {
        if (value) queryParams.append(key, value);
      });

      const response = await fetch(`/api/latest-news?${queryParams}`);
      const data = await response.json();

      if (data.status === "ok") {
        setNews(data.news || []);
        setTotalArticles(data.news?.length || 0);
      } else {
        setError(data.message || "Failed to fetch news");
      }
    } catch (err) {
      setError("Error fetching news. Please try again later.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...newFilters, page_number: 1 });
    fetchNews({ ...newFilters, page_number: 1 });
  };

  const handlePageChange = (newPageNumber) => {
    const newFilters = { ...filters, page_number: newPageNumber };
    setFilters(newFilters);
    fetchNews(newFilters);
  };

  return (
    <div className="app">
      <Header />
      <div className="container">
        <FilterBar filters={filters} onFilterChange={handleFilterChange} />

        {error && (
          <div className="error-message">
            <span>⚠️ {error}</span>
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading news articles...</p>
          </div>
        )}

        {!loading && news.length === 0 && !error && (
          <div className="no-results">
            <p>No articles found. Try adjusting your filters.</p>
          </div>
        )}

        <div className="news-grid">
          {news.map((article, index) => (
            <NewsCard key={article.id || index} article={article} />
          ))}
        </div>

        {!loading && news.length > 0 && (
          <div className="pagination">
            <button
              onClick={() => handlePageChange(filters.page_number - 1)}
              disabled={filters.page_number === 1}
              className="pagination-btn"
            >
              ← Previous
            </button>
            <span className="page-info">
              Page {filters.page_number} • {totalArticles} articles
            </span>
            <button
              onClick={() => handlePageChange(filters.page_number + 1)}
              disabled={totalArticles < filters.page_size}
              className="pagination-btn"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
