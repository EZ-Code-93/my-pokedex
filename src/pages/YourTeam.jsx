import { useState } from "react";
import { Link } from "react-router";
import { getTeam, removeFromTeam, getTrainerName } from "../services/storageService";
import NavBar from '../components/NavBar'
import styles from '../styles/YourTeam.module.css'

function YourTeam() {
  const trainer = getTrainerName() || "Trainer";
  const [team, setTeam] = useState(() => getTeam());

  function handleRemove(id) {
    const updated = removeFromTeam(id);
    setTeam(updated);
  }

  // Create an array of 6 slots so empty slots still look like a real PokéBall belt
  const slots = Array.from({ length: 6 }, (_, index) => team[index] || null);

  return (
    <>
      <main className={styles.container}>
        <NavBar />
        <header>
          <h1>{trainer}&apos;s Active Roster ({team.length} / 6)</h1>
          <p>
            Need more Pokémon? Browse <Link to="/explore">Explore Pokémon</Link> or search the{" "}
            <Link to="/pokedex">PokéDex</Link>.
          </p>
        </header>

        <div className={styles.rosterGrid}>
          {slots.map((member, index) =>
            member ? (
              <div key={member.id} className={styles.filledSlot}>
                <img src={member.sprite} alt={member.name} />
                <h3>#{member.id} {member.name.toUpperCase()}</h3>
                <p>{member.types.join(" / ")}</p>
  
                <div className={styles.slotActions}>
                  <Link to={`/pokedex/${member.name}`}>Stats</Link>
                  <button type="button" onClick={() => handleRemove(member.id)}>
                    Release
                  </button>
                </div>
              </div>
            ) : (
              <div key={`empty-${index}`} className={styles.emptySlot}>
                <p>Empty Slot #{index + 1}</p>
                <Link to="/explore">+ Find Pokémon</Link>
              </div>
            )
          )}
        </div>
      </main>
    </>
  )
}

export default YourTeam