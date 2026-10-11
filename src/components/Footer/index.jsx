import "./index.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-brand">
        <img
          className="footer-logo"
          src="https://img.icons8.com/?size=100&id=QcJO6lyhsxBi&format=png&color=000000"
          alt="RiseUpp logo"
        />
        <span className="footer-name">RiseUpp</span>
      </div>

      <p className="footer-credit">
        © {year} RiseUpp · Images provided by{" "}
        <a
          href="https://unsplash.com/?utm_source=riseupp&utm_medium=referral"
          target="_blank"
          rel="noreferrer"
        >
          Unsplash
        </a>
      </p>
    </footer>
  );
};

export default Footer;