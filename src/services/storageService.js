const API_CACHE_KEY = "pokedex_api_cache_v1";
const TRAINER_NAME_KEY = "trainer_name";

// --- GENERIC STORAGE HELPERS ---
export function getFromStorage(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.warn(`Error reading "${key}" from localStorage:`, err);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Error saving "${key}" to localStorage:`, err);
  }
}

// --- API CACHE HELPERS (Used by pokeApi.js) ---
export function getCachedItem(cacheKey) {
  const cache = getFromStorage(API_CACHE_KEY, {});
  return cache[cacheKey] ?? null;
}

export function setCachedItem(cacheKey, data) {
  const cache = getFromStorage(API_CACHE_KEY, {});
  cache[cacheKey] = data;
  saveToStorage(API_CACHE_KEY, cache);
}

// --- TRAINER PROFILE HELPERS (Used by Home.jsx) ---
export function getTrainerName() {
  return getFromStorage(TRAINER_NAME_KEY, "");
}

export function saveTrainerName(name) {
  saveToStorage(TRAINER_NAME_KEY, name);
}
