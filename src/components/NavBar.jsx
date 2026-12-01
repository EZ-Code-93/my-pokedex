import { NavLink } from 'react-router'
import styles from '../styles/NavBar.module.css'

function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/pokedex">PokeDex</NavLink>
      <NavLink to="/explore">Explore-Pokemon</NavLink>
      <NavLink to="/build-team">Build-Your-Team</NavLink>
    </nav>
  )
}

export default NavBar