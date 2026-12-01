import styles from '../styles/Home.module.css'
import Header from '../components/Header'

function Home() {

  return (
    <div className={styles.home}>
      <Header />
        <form className={styles.formCard}>
          <h2>Trainer Registration</h2>
          <label htmlFor="trainer-input">Enter your Trainer name:</label>
          <input
            id="trainer-input"
            type="text"
            placeholder="e.g., Ash"
            required
          />
          <button type="submit">Submit</button>
        </form>
    </div>
  )
}

export default Home