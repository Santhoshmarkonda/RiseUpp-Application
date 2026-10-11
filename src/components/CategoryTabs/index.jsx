import { useState } from "react";
import "./index.css";

const CATEGORIES = [
  { label: "All", value: "" },
  { label: "Mountains", value: "mountains" },
  { label: "Flowers", value: "flowers" },
  { label: "Beaches", value: "beaches" },
  { label: "Cities", value: "cities" },
  { label: "Animals", value: "animals" },
  { label: "Nature", value: "nature" },
  { label: "Travel", value: "travel" },
  { label: "Food", value: "food" },
  { label: "Architecture", value: "architecture" },
  { label: "People", value: "people" },
  { label: "Ocean", value: "ocean" },
];

const CategoryTabs = ({ onCategorySelect }) => {
  const [active, setActive] = useState("");

  const handleClick = (value) => {
    setActive(value);
    onCategorySelect(value || "popular"); // fallback for "All"
  };

  return (
    <div className="category-tab">
      {CATEGORIES.map(({ label, value }) => (
        <button
          key={label}
          className={`btn ${active === value ? "active" : ""}`}
          onClick={() => handleClick(value)}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;