import "./index.css";

const Header = () => {
  return (
    <header className="header">
      {/* Brand — clickable, scrolls to top */}
      <a href="/" className="brand" aria-label="RiseUpp home">
        <img
          className="logo"
          src="https://img.icons8.com/?size=100&id=QcJO6lyhsxBi&format=png&color=000000"
          alt="RiseUpp logo"
        />
        <div className="brand-text">
          <h1 className="heading">RiseUpp</h1>
          <span className="tagline">Find your next favorite image</span>
        </div>
      </a>

      {/* Right side — real links only */}
      <div className="header-actions">
        <a
          className="credit-link"
          href="https://unsplash.com/?utm_source=riseupp&utm_medium=referral"
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="unsplash-icon"
            src="https://img.icons8.com/?size=100&id=QcJO6lyhsxBi&format=png&color=000000"
            alt=""
          />
          <span>Powered by Unsplash</span>
        </a>
      </div>
    </header>
  );
};

export default Header;