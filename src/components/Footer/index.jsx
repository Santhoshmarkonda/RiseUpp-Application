import { CATEGORIES } from "../../constants/categories";
import { BrandLogoIcon } from "../Icons";
import "./index.css";

const FOOTER_CATEGORIES = CATEGORIES.slice(0, 6);

const Footer = ({ onSelectCategory }) => {
  const year = new Date().getFullYear();

  const handleCategoryClick = (value) => {
    if (onSelectCategory) {
      onSelectCategory(value);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <div className="footer-brand">
              <span className="footer-logo-mark" aria-hidden="true">
                <BrandLogoIcon size={18} />
              </span>
              <span className="footer-name">RiseUpp</span>
            </div>
            <p className="footer-desc">
              A clean visual discovery platform for searching, previewing, and
              downloading high-resolution photography.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Explore</h4>
            <ul className="footer-links">
              {FOOTER_CATEGORIES.map(({ label, value }) => (
                <li key={value}>
                  <button
                    type="button"
                    className="footer-link-btn"
                    onClick={() => handleCategoryClick(value)}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Community</h4>
            <ul className="footer-links">
              <li>
                <a
                  href="https://unsplash.com/?utm_source=riseupp&utm_medium=referral"
                  target="_blank"
                  rel="noreferrer"
                >
                  Unsplash
                </a>
              </li>
              <li>
                <a
                  href="https://unsplash.com/license?utm_source=riseupp&utm_medium=referral"
                  target="_blank"
                  rel="noreferrer"
                >
                  Photo License
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {year} RiseUpp. All rights reserved.</p>
          <p className="footer-credit">
            Photography via{" "}
            <a
              href="https://unsplash.com/?utm_source=riseupp&utm_medium=referral"
              target="_blank"
              rel="noreferrer"
            >
              Unsplash
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
