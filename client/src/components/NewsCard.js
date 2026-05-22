import React from "react";
import "./NewsCard.css";

function NewsCard({ article }) {
  const formatDate = (dateString) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateString;
    }
  };

  const openArticle = () => {
    if (article.url) {
      window.open(article.url, "_blank");
    }
  };

  return (
    <div className="news-card" onClick={openArticle}>
      {article.image && (
        <div className="news-image">
          <img src={article.image} alt={article.title} />
        </div>
      )}

      <div className="news-content">
        <div className="news-meta">
          {article.category && article.category.length > 0 && (
            <div className="categories">
              {article.category.slice(0, 2).map((cat, idx) => (
                <span key={idx} className="category-tag">
                  {cat.replace(/_/g, " ")}
                </span>
              ))}
            </div>
          )}
          {article.published && (
            <span className="publish-date">
              {formatDate(article.published)}
            </span>
          )}
        </div>

        <h3 className="news-title">{article.title}</h3>

        {article.description && (
          <p className="news-description">{article.description}</p>
        )}

        <div className="news-footer">
          {article.author && (
            <span className="author">By {article.author}</span>
          )}
          {article.language && (
            <span className="language">{article.language.toUpperCase()}</span>
          )}
        </div>

        <div className="news-link">Read Full Article →</div>
      </div>
    </div>
  );
}

export default NewsCard;
