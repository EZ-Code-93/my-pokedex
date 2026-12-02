const API_CACHE_KEY = "pokedex_api_cache_v1";
const TRAINER_NAME_KEY = "trainer_name";
const TEAM_KEY = "pokedex_user_team";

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

// --- TEAM HELPERS (Used by Home.jsx) ---
export function getTeam() {
  return getFromStorage(TEAM_KEY, []);
}

export function addToTeam(pokemon) {
  const team = getTeam();
  if (team.length >= 6) {
    return { success: false, message: "Your team is full (6 Pokémon max)!" };
  }
  if (team.some((member) => member.id === pokemon.id)) {
    return { success: false, message: `${pokemon.name} is already on your team!` };
  }

  const updated = [...team, pokemon];
  saveToStorage(TEAM_KEY, updated);
  return { success: true, team: updated };
}

export function removeFromTeam(pokemonId) {
  const updated = getTeam().filter((member) => member.id !== pokemonId);
  saveToStorage(TEAM_KEY, updated);
  return updated;
}