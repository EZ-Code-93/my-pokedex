import { useState } from 'react'
import { Link } from 'react-router'
import { getTrainerName, saveTrainerName, getTeam } from '../services/storageService'
import styles from '../styles/Home.module.css'
import Header from '../components/Header'
import NavBar from '../components/NavBar';

function Home() {
  const [inputName, setInputName] = useState("");
  const [user, setUser] = useState(() => getTrainerName());
  const [team] = useState(() => getTeam());

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = inputName.trim();
    if (!trimmed) return;

    setUser(trimmed);
    saveTrainerName(trimmed);
    setInputName("");
  }

  function handleResetTrainer() {
    setUser("");
    saveTrainerName("");
  }

  if (user) {
    return (
      <>     
        <div className={styles.home}>
            <div className={styles.navWrapper}>  
              <NavBar />
            </div>
          <Header user={user} />
            <div className={styles.resetWrapper}>
              <button onClick={handleResetTrainer}>Reset Trainer</button>
            </div>
            {/* Circular Team Avatars (only renders if team has members) */}
            {team.length > 0 && (
              <section className={styles.teamSection}>
                <h3>Active Roster</h3>
                <div className={styles.teamRow}>
                  {team.map((member) => (
                    <Link
                      key={member.id}
                      to={`/pokedex/${member.name}`}
                      className={styles.memberCircle}
                      title={member.name.toUpperCase()}
                    >
                      <img src={member.sprite} alt={member.name} />
                    </Link>
                  ))}
                </div>
              </section>
            )}
        </div>
      </>
    )
  }

  return (
    <div className={styles.home}>
      <Header user={user} />
        <form onSubmit={handleSubmit} className={styles.formCard}>
          <h2>Trainer Registration</h2>
          <label htmlFor="trainer-input">Enter Your Trainer Name</label>
          <input
            id="trainer-input"
            type="text"
            placeholder="e.g., Ash"
            value={inputName}
            onChange={(e) => setInputName(e.target.value)}
            required
          />
          <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Home