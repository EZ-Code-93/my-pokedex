import { useState } from 'react'
import { Routes, Route } from 'react-router'
import Home from './pages/Home.jsx'
import PokeDex from './pages/PokeDex.jsx'
import ExplorePokemon from './pages/ExplorePokemon.jsx'
import YourTeam from './pages/YourTeam.jsx'
import './App.css'

function App() {
  
  return (
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<PokeDex />} />
        <Route path="/pokedex/:name" element={<PokeDex />} />
        <Route path="/explore" element={<ExplorePokemon />} />
        <Route path="/your-team" element={<YourTeam />} />
      </Routes>
  )
}

export default App
