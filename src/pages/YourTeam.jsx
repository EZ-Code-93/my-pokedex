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
      <NavBar />
      <div className={styles.build}>
        <h1>Build Your Team</h1>
      </div>
    </>
  )
}

export default YourTeam