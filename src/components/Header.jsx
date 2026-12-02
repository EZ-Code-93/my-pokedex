import styles from '../styles/Header.module.css'

function Header({ user }) {
    if (user) {
        return (
          <header className={styles.header}>
            <h1>Welcome to your PokéDex, {user}!</h1>
          </header>
        )
    }
  return (
    <header className={styles.header}>
      <h1>Welcome to the Pokémon Trainer Portal</h1>
    </header>
  )
}

export default Header