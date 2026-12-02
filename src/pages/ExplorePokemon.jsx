import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router";
import {
  fetchAllPokemonNames,
  fetchPokemonNamesByType,
  fetchPokemonDetails,
} from "../services/pokeApi";
import { getTeam, addToTeam } from "../services/storageService";
import NavBar from '../components/NavBar'
import styles from '../styles/ExplorePokemon.module.css'

const POKEMON_TYPES = [
  "all", "normal", "fire", "water", "grass", "electric", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy",
];

const PAGE_SIZE = 20;

function ExplorePokemon() {
  // Filter & pagination state
  const [allNames, setAllNames] = useState([]);
  const [typeNames, setTypeNames] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [page, setPage] = useState(1);

  // Card display & network state
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Team roster tracking
  const [teamIds, setTeamIds] = useState(() => getTeam().map((p) => p.id));
  const [statusBanner, setStatusBanner] = useState("");

  // 1. Fetch master list of all Pokémon names once on mount
  useEffect(() => {
    const controller = new AbortController();

    fetchAllPokemonNames(controller.signal)
      .then(setAllNames)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      });

    return () => controller.abort();
  }, []);

  // 2. Fetch type-specific list whenever selectedType changes
  useEffect(() => {
    if (selectedType === "all") {
      setTypeNames(null);
      return;
    }

    const controller = new AbortController();

    fetchPokemonNamesByType(selectedType, controller.signal)
      .then(setTypeNames)
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      });

    return () => controller.abort();
  }, [selectedType]);

  // 3. Filter matching names across the whole dataset
  const matchingNames = useMemo(() => {
    const baseList = typeNames ?? allNames;
    const cleanQuery = search.trim().toLowerCase();

    if (!cleanQuery) return baseList;
    return baseList.filter((name) => name.includes(cleanQuery));
  }, [allNames, typeNames, search]);

  // Reset back to page 1 when search or type changes
  useEffect(() => {
    setPage(1);
  }, [search, selectedType]);

  // 4. Fetch card details for the current 20-Pokémon page slice
  const totalPages = Math.max(1, Math.ceil(matchingNames.length / PAGE_SIZE));

  useEffect(() => {
    if (allNames.length === 0) return;

    const controller = new AbortController();
    const startIndex = (page - 1) * PAGE_SIZE;
    const pageSlice = matchingNames.slice(startIndex, startIndex + PAGE_SIZE);

    if (pageSlice.length === 0) {
      setCards([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    Promise.all(
      pageSlice.map((name) => fetchPokemonDetails(name, controller.signal))
    )
      .then((results) => {
        if (!controller.signal.aborted) setCards(results);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [matchingNames, page, allNames.length]);

  // 5. Draft a Pokémon straight from the discovery grid
  function handleAddPokemon(pokemon) {
    const result = addToTeam(pokemon);
    if (result.success) {
      setTeamIds(result.team.map((member) => member.id));
      setStatusBanner(
        `Added ${pokemon.name.toUpperCase()} (${result.team.length}/6 on team)`
      );
    } else {
      setStatusBanner(result.message);
    }
  }

  return (
    <>
      <NavBar />
      
      <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>Explore Pokémon</h1>
          <p>
            Team Slots Filled: <strong>{teamIds.length} / 6</strong>
          </p>
        </div>

        {/* Search & Type Controls */}
        <div className={styles.controls}>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
          />

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className={styles.typeSelect}
          >
            {POKEMON_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === "all" ? "All Types" : type.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </header>
      </main>
    </>
  )
}

export default ExplorePokemon