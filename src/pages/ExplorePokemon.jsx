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
    return baseList.filter((name) => name.startsWith(cleanQuery));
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

      {/* Feedback Banner when adding to team */}
      {statusBanner && (
        <div className={styles.banner}>
          <span>{statusBanner}</span>
          <Link to="/your-team">View Team →</Link>
        </div>
      )}

      {/* Grid Display */}
      {error && <p className={styles.error}>Error: {error}</p>}

      {loading ? (
        <p className={styles.statusText}>Loading Pokémon...</p>
      ) : cards.length === 0 ? (
        <p className={styles.statusText}>No Pokémon match your search.</p>
      ) : (
        <div className={styles.grid}>
          {cards.map((p) => {
            const alreadyInTeam = teamIds.includes(p.id);
            const teamFull = teamIds.length >= 6;

            return (
              <article key={p.id} className={styles.card}>
                <span className={styles.dexNumber}>#{p.id}</span>
                <img src={p.sprite} alt={p.name} className={styles.sprite} />
                <h3 className={styles.name}>{p.name}</h3>
                <p className={styles.types}>{p.types.join(" / ")}</p>

                <div className={styles.cardActions}>
                  <Link to={`/pokedex/${p.name}`} className={styles.inspectBtn}>
                    PokéDex
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleAddPokemon(p)}
                    disabled={alreadyInTeam || teamFull}
                    className={styles.addBtn}
                  >
                    {alreadyInTeam ? "In Team" : "+ Team"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination Footer */}
      <footer className={styles.pagination}>
        <button
          type="button"
          disabled={page <= 1 || loading}
          onClick={() => setPage((p) => p - 1)}
        >
          ← Previous
        </button>

        <span>
          Page {page} of {totalPages} ({matchingNames.length} Pokémon)
        </span>

        <button
          type="button"
          disabled={page >= totalPages || loading}
          onClick={() => setPage((p) => p + 1)}
        >
          Next →
        </button>
      </footer>
      </main>
    </>
  )
}

export default ExplorePokemon