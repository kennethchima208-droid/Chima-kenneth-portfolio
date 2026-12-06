// Only allow normal web links (http / https). Blocks things like "javascript:".
export function isValidUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

// Turns "/images/profile.jpg" into a path that also works if the site is
// deployed in a sub-folder. Full web addresses are returned unchanged.
export function assetUrl(path) {
  if (!path || typeof path !== "string") return "";
  if (/^https?:\/\//i.test(path)) return path;
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
