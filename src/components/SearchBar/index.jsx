import "./index.css";

const SearchBar = ({ activeQuery }) => {
  const isEditorial = activeQuery === "editorial";

  return (
    <section className="intro-section" aria-label="Gallery introduction">
      <div className="intro-inner">
        <h1 className="intro-title">
          {isEditorial ? "RiseUpp" : activeQuery}
        </h1>
        <p className="intro-subtitle">
          {isEditorial
            ? "Curated high-resolution photography for creators everywhere."
            : `High-resolution ${activeQuery} photography ready to download.`}
        </p>
      </div>
    </section>
  );
};

export default SearchBar;
