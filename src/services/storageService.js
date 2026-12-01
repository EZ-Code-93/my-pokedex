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


// --- TRAINER PROFILE HELPERS (Used by Home.jsx) ---
export function getTrainerName() {
  return getFromStorage(TRAINER_NAME_KEY, "");
}

export function saveTrainerName(name) {
  saveToStorage(TRAINER_NAME_KEY, name);
}
