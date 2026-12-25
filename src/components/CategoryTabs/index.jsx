import { Fragment } from "react";
import { CATEGORIES } from "../../constants/categories";
import "./index.css";

const CategoryTabs = ({ activeQuery, onCategorySelect }) => {
  const normalized = activeQuery.trim().toLowerCase();

  return (
    <nav className="category-wrapper" aria-label="Image categories">
      <div className="category-tab">
        {CATEGORIES.map(({ label, value }, index) => {
          const isActive = normalized === value;
          return (
            <Fragment key={label}>
              <button
                type="button"
                className={`btn ${isActive ? "active" : ""}`}
                aria-pressed={isActive}
                onClick={() => onCategorySelect(value)}
              >
                {label}
              </button>
              {index === 0 && (
                <span className="category-divider" aria-hidden="true" />
              )}
            </Fragment>
          );
        })}
      </div>
    </nav>
  );
};

export default CategoryTabs;
