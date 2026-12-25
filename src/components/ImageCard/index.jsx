import { useState } from "react";
import { downloadPhoto } from "../../services/unsplashApi";
import { DownloadIcon } from "../Icons";
import "./index.css";

const ImageCard = ({ image, onSelect }) => {
  const [downloading, setDownloading] = useState(false);

  const photographerUrl = `${image.user.links.html}?utm_source=riseupp&utm_medium=referral`;
  const aspectRatio =
    image.width && image.height ? `${image.width} / ${image.height}` : undefined;

  const handleCardKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect(image);
    }
  };

  const handleDownload = async (event) => {
    event.stopPropagation();
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadPhoto(image);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <article
      className="image-card"
      style={{ backgroundColor: image.color || "#f3f4f6" }}
      onClick={() => onSelect(image)}
      onKeyDown={handleCardKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`View photo: ${image.alt_description || "Unsplash image"}`}
    >
      <img
        src={image.urls.small}
        alt={image.alt_description || "Unsplash image"}
        loading="lazy"
        style={aspectRatio ? { aspectRatio } : undefined}
      />

      <div className="image-overlay">
        <div className="overlay-bottom">
          <a
            href={photographerUrl}
            target="_blank"
            rel="noreferrer"
            className="user-info"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={image.user.profile_image.small}
              alt={image.user.name}
              className="user-avatar"
            />
            <span className="user-name">{image.user.name}</span>
          </a>

          <button
            type="button"
            className={`icon-btn download-btn ${downloading ? "is-downloading" : ""}`}
            title={downloading ? "Downloading..." : "Download photo"}
            aria-label={`Download photo by ${image.user.name}`}
            disabled={downloading}
            onClick={handleDownload}
          >
            {downloading ? (
              <span className="btn-spinner" aria-hidden="true" />
            ) : (
              <DownloadIcon size={17} />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default ImageCard;
