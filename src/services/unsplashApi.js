const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

/**
 * Search photos on Unsplash with optional orientation filtering and AbortSignal.
 */
export const searchPhotos = async (
  query,
  page = 1,
  { orientation = "all", signal } = {}
) => {
  if (!ACCESS_KEY) {
    throw new Error(
      "Missing VITE_UNSPLASH_ACCESS_KEY. Add it to your .env file to load images."
    );
  }

  const params = new URLSearchParams({
    query: query || "editorial",
    page: String(page),
    per_page: "20",
  });

  if (orientation && orientation !== "all") {
    params.set("orientation", orientation);
  }

  const response = await fetch(
    `https://api.unsplash.com/search/photos?${params.toString()}`,
    {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
      signal,
    }
  );

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error(
        "Unsplash API rate limit reached. Please try again in a few minutes."
      );
    }
    throw new Error(`Failed to fetch images (${response.status})`);
  }

  return response.json();
};

/**
 * Download an Unsplash photo directly as a file and record the download event
 * via Unsplash's download_location endpoint when available.
 */
export const downloadPhoto = async (image) => {
  if (!image) return;

  // Notify Unsplash download tracking endpoint (best-effort, non-blocking)
  if (image.links?.download_location && ACCESS_KEY) {
    fetch(image.links.download_location, {
      headers: {
        Authorization: `Client-ID ${ACCESS_KEY}`,
      },
    }).catch(() => {});
  }

  const fileUrl = image.urls?.full || image.urls?.regular || image.urls?.small;
  const slug = (image.alt_description || image.id || "riseupp-photo")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  const filename = `${slug || "riseupp-photo"}.jpg`;

  try {
    const response = await fetch(fileUrl);
    if (!response.ok) throw new Error("Download failed");

    const blob = await response.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  } catch {
    // Fallback: open the direct Unsplash download URL in a new tab
    const fallbackUrl =
      image.links?.download ||
      `${fileUrl}?utm_source=riseupp&utm_medium=referral`;
    window.open(fallbackUrl, "_blank", "noopener,noreferrer");
  }
};
