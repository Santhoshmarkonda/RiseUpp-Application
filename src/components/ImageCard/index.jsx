import "./index.css";

const ImageCard = ({ image }) => {
  const photographerUrl = `${image.user.links.html}?utm_source=riseupp&utm_medium=referral`;
  const unsplashUrl = "https://unsplash.com/?utm_source=riseupp&utm_medium=referral";
  const downloadUrl = `${image.links.download}?utm_source=riseupp&utm_medium=referral`;

  return (
    <div className="image-card">
      {/* The photo */}
      <img
        src={image.urls.small}
        alt={image.alt_description || "Unsplash image"}
        loading="lazy"
      />

      {/* Gradient overlay that appears on hover */}
      <div className="image-overlay">
        {/* Bottom: photographer info + download */}
        <div className="overlay-bottom">
          <a
            href={photographerUrl}
            target="_blank"
            rel="noreferrer"
            className="user-info"
          >
            <img
              src={image.user.profile_image.small}
              alt={image.user.name}
              className="user-avatar"
            />
            <span className="user-name">{image.user.name}</span>
          </a>

          <a
            href={downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="icon-btn download-btn"
            title="Download"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ImageCard;