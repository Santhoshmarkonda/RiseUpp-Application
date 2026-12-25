import { useEffect, useState } from "react";
import { downloadPhoto } from "../../services/unsplashApi";
import {
  CloseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  HeartIcon,
} from "../Icons";
import "./index.css";

const ImageModal = ({ image, onClose }) => {
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!image) return null;

  const photographerUrl = `${image.user.links.html}?utm_source=riseupp&utm_medium=referral`;
  const photoPageUrl = `${image.links.html}?utm_source=riseupp&utm_medium=referral`;
  const caption = image.description || image.alt_description;

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadPhoto(image);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={caption || "Photo preview"}
      onClick={onClose}
    >
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <a
            href={photographerUrl}
            target="_blank"
            rel="noreferrer"
            className="modal-user"
          >
            <img
              src={image.user.profile_image.medium || image.user.profile_image.small}
              alt={image.user.name}
              className="modal-avatar"
            />
            <div className="modal-user-meta">
              <span className="modal-user-name">{image.user.name}</span>
              {image.user.username && (
                <span className="modal-username">@{image.user.username}</span>
              )}
            </div>
          </a>

          <div className="modal-actions">
            <a
              href={photoPageUrl}
              target="_blank"
              rel="noreferrer"
              className="modal-btn modal-btn-secondary"
              title="View original source"
            >
              <span>Source</span>
              <ExternalLinkIcon size={14} />
            </a>

            <button
              type="button"
              className="modal-btn modal-btn-primary"
              onClick={handleDownload}
              disabled={downloading}
            >
              {downloading ? (
                <span className="modal-btn-spinner" aria-hidden="true" />
              ) : (
                <DownloadIcon size={15} />
              )}
              <span>{downloading ? "Downloading..." : "Download"}</span>
            </button>

            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close preview"
              title="Close (Esc)"
            >
              <CloseIcon size={17} />
            </button>
          </div>
        </div>

        <div
          className="modal-media"
          style={{ backgroundColor: image.color || "#f3f4f6" }}
        >
          <img
            src={image.urls.regular}
            alt={image.alt_description || "Unsplash image"}
          />
        </div>

        <div className="modal-footer">
          <p className="modal-caption">
            {caption
              ? caption.charAt(0).toUpperCase() + caption.slice(1)
              : "Untitled photograph"}
          </p>
          <div className="modal-stats">
            {typeof image.likes === "number" && (
              <span className="modal-stat">
                <HeartIcon size={14} />
                {image.likes.toLocaleString()}
              </span>
            )}
            {image.width && image.height && (
              <span className="modal-stat">
                {image.width} × {image.height}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageModal;
