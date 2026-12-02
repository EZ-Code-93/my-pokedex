import NavBar from '../components/NavBar'
import styles from '../styles/PokeDex.module.css'

function PokeDex() {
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