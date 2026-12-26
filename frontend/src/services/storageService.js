const PREFIX = "interactiveway_mastered_";
export function getMastered(track, level) {
  try { return new Set(JSON.parse(localStorage.getItem(PREFIX + (track === "hybris" ? "hybris" : level === "fresher" ? "sd_beginner" : "sd_experienced")) || "[]")); } catch { return new Set(); }
}
export function saveMastered(track, level, ids) {
  const key = PREFIX + (track === "hybris" ? "hybris" : level === "fresher" ? "sd_beginner" : "sd_experienced");
  localStorage.setItem(key, JSON.stringify([...ids]));
}
