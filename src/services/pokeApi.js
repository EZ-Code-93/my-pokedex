import { getCachedItem, setCachedItem } from './storageService';

const BASE_URL = "https://pokeapi.co/api/v2";

// Reusable wrapper that checks storageService before calling fetch
async function cachedFetch(url, signal) {
  const cached = getCachedItem(url);
  if (cached) return cached;

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`API Error (${res.status}) for ${url}`);
  const data = await res.json();

  setCachedItem(url, data);
  return data;
}

function normalizePokemon(raw) {
  return {
    id: raw.id,
    name: raw.name,
    sprite:
      raw.sprites.other["official-artwork"].front_default ||
      raw.sprites.front_default,
    types: raw.types.map((t) => t.type.name),
    stats: raw.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    speciesUrl: raw.species.url,
  };
}
// Fetch detailed Pokémon information by name or ID, with caching
export async function fetchPokemonDetails(nameOrId, signal) {
  const key = String(nameOrId).toLowerCase().trim();
  const cacheKey = `pokemon:${key}`;

  const cached = getCachedItem(cacheKey);
  if (cached) return cached;

  const res = await fetch(`${BASE_URL}/pokemon/${key}`, { signal });
  if (!res.ok) throw new Error(`Could not find Pokémon: ${nameOrId}`);

  const slim = normalizePokemon(await res.json());
  setCachedItem(cacheKey, slim);
  setCachedItem(`pokemon:${slim.id}`, slim);
  return slim;
}
// Fetch all Pokémon names, with caching
export async function fetchAllPokemonNames(signal) {
  const data = await cachedFetch(`${BASE_URL}/pokemon?limit=1350`, signal);
  return data.results.map((p) => p.name);
}

// Fetch Pokémon names by type, with caching
export async function fetchPokemonNamesByType(type, signal) {
  const data = await cachedFetch(`${BASE_URL}/type/${type}`, signal);
  return data.pokemon.map((entry) => entry.pokemon.name);
}

// Recursively extract evolution names from an evolution chain node
function extractEvolutionNames(node, list = []) {
  list.push(node.species.name);
  node.evolves_to?.forEach((next) => extractEvolutionNames(next, list));
  return list;
}

// Fetch the full evolution chain for a given species URL, with caching
export async function fetchEvolutionChain(speciesUrl, signal) {
  const speciesData = await cachedFetch(speciesUrl, signal);
  const evoData = await cachedFetch(speciesData.evolution_chain.url, signal);
  const names = extractEvolutionNames(evoData.chain);
  return Promise.all(names.map((name) => fetchPokemonDetails(name, signal)));
}

// Fetch type weaknesses for a list of types, with caching
export async function fetchTypeWeaknesses(types, signal) {
  const typeDataList = await Promise.all(
    types.map((t) => cachedFetch(`${BASE_URL}/type/${t}`, signal))
  );

  const multipliers = {};
  typeDataList.forEach(({ damage_relations }) => {
    damage_relations.double_damage_from.forEach(({ name }) => {
      multipliers[name] = (multipliers[name] ?? 1) * 2;
    });
    damage_relations.half_damage_from.forEach(({ name }) => {
      multipliers[name] = (multipliers[name] ?? 1) * 0.5;
    });
    damage_relations.no_damage_from.forEach(({ name }) => {
      multipliers[name] = 0;
    });
  });

  return Object.entries(multipliers)
    .filter(([, mult]) => mult > 1)
    .sort((a, b) => b[1] - a[1])
    .map(([type, multiplier]) => ({ type, multiplier }));
}