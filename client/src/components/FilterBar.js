import React, { useState } from "react";
import "./FilterBar.css";

function FilterBar({ filters, onFilterChange }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFilters = {
      ...localFilters,
      [name]: value,
    };
    setLocalFilters(newFilters);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onFilterChange(localFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      language: "en",
      country: "",
      category: "",
      page_number: 1,
      page_size: 30,
    };
    setLocalFilters(defaultFilters);
    onFilterChange(defaultFilters);
  };

  return (
    <form className="filter-bar" onSubmit={handleSubmit}>
      <div className="filter-group">
        <label htmlFor="language">Language</label>
        <select
          id="language"
          name="language"
          value={localFilters.language}
          onChange={handleChange}
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
          <option value="it">Italian</option>
          <option value="pt">Portuguese</option>
          <option value="ru">Russian</option>
          <option value="zh">Chinese</option>
          <option value="ar">Arabic</option>
          <option value="ja">Japanese</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={localFilters.category}
          onChange={handleChange}
        >
          <option value="">All Categories</option>
          <option value="general">General</option>
          <option value="society">Society</option>
          <option value="science_technology">Science & Technology</option>
          <option value="politics_government">Politics & Government</option>
          <option value="economy_business_finance">Business & Finance</option>
          <option value="arts_culture_entertainment">
            Arts & Entertainment
          </option>
          <option value="lifestyle_leisure">Lifestyle</option>
          <option value="sport">Sports</option>
          <option value="health">Health</option>
          <option value="environment">Environment</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="country">Country</label>
        <input
          type="text"
          id="country"
          name="country"
          placeholder="e.g., US, GB, IN"
          value={localFilters.country}
          onChange={handleChange}
          maxLength="2"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="page_size">Articles per page</label>
        <select
          id="page_size"
          name="page_size"
          value={localFilters.page_size}
          onChange={handleChange}
        >
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="30">30</option>
          <option value="50">50</option>
          <option value="100">100</option>
        </select>
      </div>

      <div className="filter-actions">
        <button type="submit" className="btn-search">
          🔍 Search
        </button>
        <button type="button" onClick={resetFilters} className="btn-reset">
          ↺ Reset
        </button>
      </div>
    </form>
  );
}

export default FilterBar;
