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

  return (
    <>
      <NavBar />
      <div className={styles.explore}>
        <h1>Explore Pokémon</h1>
      </div>
    </>
  )
}

export default ExplorePokemon