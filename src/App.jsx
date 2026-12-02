import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { getTrainerName, saveTrainerName } from './services/storageService'
import Home from './pages/Home.jsx'
import PokeDex from './pages/PokeDex.jsx'
import ExplorePokemon from './pages/ExplorePokemon.jsx'
import BuildYourTeam from './pages/BuildYourTeam.jsx'
import './App.css'

function App() {
  const [user, setUser] = useState(() => getTrainerName());

  function handleUpdateUser(newName) {
    setUser(newName);
    saveTrainerName(newName);
  }

  return (
      <Routes>
        <Route path="/" element={<Home user={user} onUpdateUser={handleUpdateUser} />} />
        <Route path="/pokedex" element={<PokeDex />} />
        <Route path="/pokedex/:name" element={<PokeDex />} />
        <Route path="/explore" element={<ExplorePokemon />} />
        <Route path="/build" element={<BuildYourTeam />} />
      </Routes>
  )
}

export default App
