import styles from '../styles/Home.module.css'
import Header from '../components/Header'
import { useState } from 'react'
import NavBar from '../components/NavBar';

function Home({ user, onUpdateUser }) {
  const [inputName, setInputName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = inputName.trim();
    if (!trimmed) return;

    onUpdateUser(trimmed);
    setInputName("");
  }

  function handleResetTrainer() {
    onUpdateUser("");
  }

  if (user) {
    return (
      <>
        
        <div className={styles.home}>
            <div>  
              <NavBar />
            </div>
          <Header user={user} />
            <div className={styles.formCard}>
              <button onClick={handleResetTrainer}>Reset Trainer</button>
            </div>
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