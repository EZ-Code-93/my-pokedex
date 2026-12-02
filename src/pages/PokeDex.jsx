import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import {
  fetchPokemonDetails,
  fetchEvolutionChain,
  fetchTypeWeaknesses,
} from "../services/pokeApi";
import { addToTeam, getTeam } from "../services/storageService";
import NavBar from '../components/NavBar'
import styles from '../styles/PokeDex.module.css'

function PokeDex() {
  const { name } = useParams();
  const navigate = useNavigate();

  const [query, setQuery] = useState(name || "pikachu");
  const [pokemon, setPokemon] = useState(null);
  const [evolutions, setEvolutions] = useState([]);
  const [weaknesses, setWeaknesses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [teamFeedback, setTeamFeedback] = useState("");
  const [teamIds, setTeamIds] = useState(() => getTeam().map((p) => p.id));


  
  return (
    <>
      <NavBar />
      <div className={styles.pokedex}>
        <h1>PokéDex</h1>
      </div>
    </>
  )
}

export default PokeDex