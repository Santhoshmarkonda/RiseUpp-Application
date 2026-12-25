import { useCallback, useEffect, useRef, useState } from "react";
import { searchPhotos } from "../../services/unsplashApi";
import { AlertCircleIcon, SearchIcon } from "../Icons";
import ImageCard from "../ImageCard";
import ImageModal from "../ImageModal";
import "./index.css";

const ORIENTATIONS = [
  { label: "All", value: "all" },
  { label: "Landscape", value: "landscape" },
  { label: "Portrait", value: "portrait" },
  { label: "Square", value: "squarish" },
];

const SKELETON_HEIGHTS = [260, 340, 220, 300, 280, 360, 240, 310, 270, 330, 230, 290];

const ImageGallery = ({ query, orientation, onOrientationChange, onReset }) => {
  const [images, setImages] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const sentinelRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFirstPage = async () => {
      try {
        const data = await searchPhotos(query, 1, {
          orientation,
          signal: controller.signal,
        });
        setImages(data.results || []);
        setTotal(data.total || 0);
        setHasMore((data.total_pages || 0) > 1);
        setError(null);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Something went wrong while loading images.");
        setImages([]);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFirstPage();
    return () => controller.abort();
  }, [query, orientation, retryCount]);

  const fetchNextPage = useCallback(async () => {
    if (loadingMore || !hasMore || error) return;

    setLoadingMore(true);
    const nextPage = page + 1;

    try {
      const data = await searchPhotos(query, nextPage, { orientation });
      setImages((prev) => {
        const existingIds = new Set(prev.map((item) => item.id));
        const uniqueNew = (data.results || []).filter(
          (item) => !existingIds.has(item.id)
        );
        return [...prev, ...uniqueNew];
      });
      setPage(nextPage);
      setHasMore(nextPage < (data.total_pages || 0));
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, hasMore, error, page, query, orientation]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || loading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          fetchNextPage();
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextPage, loading]);

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    setRetryCount((count) => count + 1);
  };

  return (
    <section className="gallery-section" aria-label="Search results">
      <div className="gallery-toolbar">
        <div className="gallery-title-group">
          <h2 className="gallery-heading">
            {query === "editorial" ? "Trending" : query}
          </h2>
          {!loading && !error && (
            <span className="gallery-count">
              {total.toLocaleString()} {total === 1 ? "photo" : "photos"}
            </span>
          )}
        </div>

        <div className="orientation-filter" role="group" aria-label="Filter by orientation">
          {ORIENTATIONS.map(({ label, value }) => (
            <button
              key={value}
              type="button"
              className={`filter-pill ${orientation === value ? "active" : ""}`}
              aria-pressed={orientation === value}
              onClick={() => onOrientationChange(value)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="image-gallery" aria-busy="true" aria-label="Loading images">
          {SKELETON_HEIGHTS.map((height, index) => (
            <div
              key={index}
              className="skeleton-card"
              style={{ height: `${height}px` }}
            />
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="gallery-state">
          <div className="state-icon state-icon-error" aria-hidden="true">
            <AlertCircleIcon size={26} />
          </div>
          <h3>Unable to load photos</h3>
          <p>{error}</p>
          <button type="button" className="state-btn" onClick={handleRetry}>
            Try again
          </button>
        </div>
      )}

      {!loading && !error && images.length === 0 && (
        <div className="gallery-state">
          <div className="state-icon" aria-hidden="true">
            <SearchIcon size={26} />
          </div>
          <h3>No photos found</h3>
          <p>
            We couldn&apos;t find any images matching &ldquo;{query}&rdquo;
            {orientation !== "all" ? ` in ${orientation} orientation` : ""}.
          </p>
          <button type="button" className="state-btn" onClick={onReset}>
            Explore trending photos
          </button>
        </div>
      )}

      {!loading && !error && images.length > 0 && (
        <>
          <div className="image-gallery">
            {images.map((image) => (
              <ImageCard
                key={image.id}
                image={image}
                onSelect={setSelectedImage}
              />
            ))}
          </div>

          <div className="gallery-status" ref={sentinelRef}>
            {loadingMore && (
              <>
                <div className="spinner" />
                <p className="status-text">Loading more photos…</p>
              </>
            )}

            {!hasMore && !loadingMore && (
              <div className="end-block">
                <div className="end-line" />
                <p className="end-text">You&apos;ve reached the end</p>
                <div className="end-line" />
              </div>
            )}
          </div>
        </>
      )}

      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </section>
  );
};

export default ImageGallery;
