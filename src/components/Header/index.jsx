import { useState } from "react";
import { BrandLogoIcon, CloseIcon, SearchIcon } from "../Icons";
import "./index.css";

const Header = ({ activeQuery = "", onSearch, onSelectCategory, onReset }) => {
  const [inputValue, setInputValue] = useState("");
  const normalized = activeQuery.trim().toLowerCase();

  const handleBrandClick = (event) => {
    if (onReset) {
      event.preventDefault();
      setInputValue("");
      onReset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || !onSearch) return;
    onSearch(trimmed);
  };

  const handleNavClick = (value) => {
    if (onSelectCategory) {
      onSelectCategory(value);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <div className="header-inner">
        <a
          href="/"
          className="brand"
          aria-label="RiseUpp home"
          onClick={handleBrandClick}
        >
          <span className="brand-mark" aria-hidden="true">
            <BrandLogoIcon size={20} />
          </span>
          <span className="brand-name">RiseUpp</span>
        </a>

        <form className="header-search" onSubmit={handleSubmit} role="search">
          <button
            type="submit"
            className="header-search-icon-btn"
            aria-label="Search"
          >
            <SearchIcon size={16} />
          </button>

          <input
            className="header-search-input"
            type="search"
            placeholder="Search high-resolution images"
            aria-label="Search high-resolution images"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
          />

          {inputValue && (
            <button
              type="button"
              className="header-search-clear"
              onClick={() => setInputValue("")}
              aria-label="Clear search"
            >
              <CloseIcon size={14} />
            </button>
          )}
        </form>

        <nav className="header-nav" aria-label="Primary navigation">
          <button
            type="button"
            className={`header-nav-link ${normalized === "editorial" ? "active" : ""}`}
            onClick={() => handleNavClick("editorial")}
          >
            Explore
          </button>
          <button
            type="button"
            className={`header-nav-link ${normalized === "wallpapers" ? "active" : ""}`}
            onClick={() => handleNavClick("wallpapers")}
          >
            Wallpapers
          </button>
          <button
            type="button"
            className={`header-nav-link ${normalized === "nature" ? "active" : ""}`}
            onClick={() => handleNavClick("nature")}
          >
            Nature
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
