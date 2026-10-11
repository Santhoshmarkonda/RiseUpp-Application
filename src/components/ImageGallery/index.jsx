import { useEffect, useRef, useState } from "react";
import { searchPhotos } from "../../services/unsplashApi";
import ImageCard from "../ImageCard";
import "./index.css";

const ImageGallery = ({ query }) => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);        // initial page load
  const [loadingMore, setLoadingMore] = useState(false); // pagination load
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const sentinelRef = useRef(null);

  /* ============================================
     Reset + fetch page 1 whenever the query changes
     ============================================ */
  useEffect(() => {
    setImages([]);
    setPage(1);
    setHasMore(true);
    setLoading(true);

    const fetchFirstPage = async () => {
      try {
        const data = await searchPhotos(query, 1);
        setImages(data.results);
        setHasMore(data.total_pages > 1);
      } catch (error) {
        console.error(error);
        setImages([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFirstPage();
  }, [query]);

  /* ============================================
     Fetch the next page
     ============================================ */
  const fetchNextPage = async () => {
    if (loadingMore || !hasMore) return;

    setLoadingMore(true);
    const nextPage = page + 1;

    try {
      const data = await searchPhotos(query, nextPage);
      setImages((prev) => [...prev, ...data.results]);
      setPage(nextPage);
      setHasMore(nextPage < data.total_pages);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingMore(false);
    }
  };

  /* ============================================
     IntersectionObserver — auto-load next page on scroll
     ============================================ */
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, hasMore, loadingMore, query]);

  /* ============================================
     UI States
     ============================================ */
  if (loading) {
    return (
      <div className="gallery-loader">
        <div className="spinner" />
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="no-results">
        <img
          src="https://img.magnific.com/free-vector/glitch-error-404-page_23-2148105404.jpg?semt=ais_hybrid&w=740&q=80"
          alt="No results found"
        />
        <h2>No results found</h2>
        <p>Try searching for something else.</p>
      </div>
    );
  }

  return (
    <>
      <h2 className="gallery-heading">{query}</h2>

      <div className="image-gallery">
        {images.map((image) => (
          <ImageCard key={image.id} image={image} />
        ))}
      </div>

      {/* Bottom status area — triggers infinite scroll */}
      <div className="gallery-status" ref={sentinelRef}>
        {loadingMore && (
          <>
            <div className="spinner" />
            <p className="status-text">Loading more images…</p>
          </>
        )}

        {!hasMore && !loadingMore && (
          <div className="end-block">
            <div className="end-line" />
            <p className="end-text">You've reached the end</p>
            <div className="end-line" />
          </div>
        )}
      </div>
    </>
  );
};

export default ImageGallery;