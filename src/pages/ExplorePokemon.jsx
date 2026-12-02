import NavBar from '../components/NavBar'
import styles from '../styles/ExplorePokemon.module.css'

function ExplorePokemon() {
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