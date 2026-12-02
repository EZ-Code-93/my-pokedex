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