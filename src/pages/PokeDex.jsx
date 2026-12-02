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

// Runs whenever the URL param changes (or on initial load with "pikachu")
  useEffect(() => {
    const target = name || "pikachu";
    const controller = new AbortController();

    async function lookupPokemon() {
      setLoading(true);
      setError(null);
      setTeamFeedback("");

      try {
        const details = await fetchPokemonDetails(target, controller.signal);
        setPokemon(details);

        // Load evolution chain and weaknesses in parallel
        const [evoData, weaknessData] = await Promise.all([
          fetchEvolutionChain(details.speciesUrl, controller.signal),
          fetchTypeWeaknesses(details.types, controller.signal),
        ]);

        setEvolutions(evoData);
        setWeaknesses(weaknessData);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setPokemon(null);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    lookupPokemon();
    return () => controller.abort();
  }, [name]);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) return;
    navigate(`/pokedex/${cleaned}`);
  }

  function handleAddToTeam() {
    if (!pokemon) return;
    const result = addToTeam(pokemon);
    if (result.success) {
      setTeamIds(result.team.map((p) => p.id));
      setTeamFeedback(`${pokemon.name.toUpperCase()} added to your team!`);
    } else {
      setTeamFeedback(result.message);
    }
  }

  const isOnTeam = pokemon && teamIds.includes(pokemon.id);
  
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