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
      <main className={styles.pageWrapper}>
        <NavBar />
      {/* Outer Red Pokédex Casing */}
      <div className={styles.pokedexShell}>
        {/* Interior Pokédex Screen */}
        <div className={styles.pokedexScreen}>
          {loading && <p>Scanning PokéDex database...</p>}
          {error && <p className={styles.error}>{error}</p>}

          {!loading && !error && pokemon && (
            <div className={styles.screenContent}>
              <div className={styles.topRow}>
                <img src={pokemon.sprite} alt={pokemon.name} className={styles.sprite} />
                <div>
                  <h2>#{pokemon.id} {pokemon.name.toUpperCase()}</h2>
                  <p>Types: {pokemon.types.join(" / ")}</p>

                  <button
                    type="button"
                    onClick={handleAddToTeam}
                    disabled={isOnTeam || teamIds.length >= 6}
                  >
                    {isOnTeam ? "On Your Team" : "+ Add to Team"}
                  </button>
                  {teamFeedback && <p className={styles.feedback}>{teamFeedback}</p>}
                </div>
              </div>

              {/* Base Stats Bars */}
              <div className={styles.statsSection}>
                <h3>Base Stats</h3>
                {pokemon.stats.map((s) => (
                  <div key={s.name} className={styles.statRow}>
                    <span>{s.name}: {s.value}</span>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{ width: `${Math.min(100, (s.value / 255) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Weaknesses & Evolutions */}
              <div className={styles.extraInfo}>
                <div>
                  <h4>Weaknesses</h4>
                  <p>{weaknesses.map((w) => `${w.type} (${w.multiplier}x)`).join(", ") || "None"}</p>
                </div>

                <div>
                  <h4>Evolutions</h4>
                  <div className={styles.evoRow}>
                    {evolutions.map((evo) => (
                      <button
                        key={evo.id}
                        type="button"
                        onClick={() => {
                          setQuery(evo.name);
                          navigate(`/pokedex/${evo.name}`);
                        }}
                      >
                        {evo.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Pokédex Control Panel */}
        <form onSubmit={handleSearchSubmit} className={styles.controlPanel}>
          <input
            type="text"
            placeholder="Enter Pokémon name or ID..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
      </div>
    </main>
    </>
  )
}

export default PokeDex