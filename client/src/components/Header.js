import React from "react";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <span className="logo-icon">📰</span>
          <h1>Daily News</h1>
        </div>
        <p className="tagline">Stay informed with the latest global news</p>
      </div>
    </header>
  );
}

export default Header;
