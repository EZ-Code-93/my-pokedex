import { useState } from 'react'
import { Routes, Route } from 'react-router'
import { getTrainerName, saveTrainerName } from './services/storageService'
import Home from './pages/Home.jsx'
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
      </Routes>
  )
}

export default App
