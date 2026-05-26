/**
 * Extracts the 11-char YouTube video ID from a given URL.
 * Supports:
 * - https://www.youtube.com/watch?v=dQw4w9WgXcQ
 * - https://youtu.be/dQw4w9WgXcQ
 * - https://www.youtube.com/embed/dQw4w9WgXcQ
 * - https://www.youtube.com/shorts/dQw4w9WgXcQ
 */
export function getYouTubeId(url: string): string | null {
  if (!url) return null;
  
  // Standard regex check
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
  const match = url.match(regExp);
  if (match && match[2] && match[2].length === 11) {
    return match[2];
  }

  // Fallback programmatic URL parsing
  try {
    const cleanUrl = url.trim();
    const urlObj = new URL(cleanUrl.startsWith("http") ? cleanUrl : `https://${cleanUrl}`);
    
    if (urlObj.hostname.includes("youtube.com") || urlObj.hostname.includes("youtu.be")) {
      const v = urlObj.searchParams.get("v");
      if (v && v.length === 11) {
        return v;
      }
      
      const pathParts = urlObj.pathname.split("/");
      // E.g., /shorts/ID or /embed/ID
      if (pathParts.includes("shorts") || pathParts.includes("embed")) {
        const id = pathParts[pathParts.length - 1];
        if (id && id.length === 11) {
          return id;
        }
      }
      
      // E.g. youtu.be/ID
      if (urlObj.hostname.includes("youtu.be")) {
        const id = pathParts[1];
        if (id && id.length === 11) {
          return id;
        }
      }
    }
  } catch (e) {
    // If it's not a parsable absolute URL, gracefully return null
  }
  
  return null;
}
