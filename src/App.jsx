import { useState } from 'react'
import { Link, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './components/Home'
import Recipes from './components/Recipes'
import CategoryMeals from './components/CategoryMeals'
import RecipeDetails from './components/RecipeDetails'
import Login from './components/Login'
import Signup from './components/Signup'

function App() {
  const [user, setUser] = useState('')

  function handleAuthenticate(email) {
    setUser(email)
  }

  function handleLogout() {
    setUser('')
  }

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={handleLogout} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/recipes/:category" element={<CategoryMeals />} />
          <Route path="/recipes/:category/:id" element={<RecipeDetails />} />
          <Route
            path="/login"
            element={<Login onAuthenticate={handleAuthenticate} />}
          />
          <Route
            path="/signup"
            element={<Signup onAuthenticate={handleAuthenticate} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}

function NotFound() {
  return (
    <section className="empty-state">
      <h1>Page not found</h1>
      <p>The page you’re looking for doesn’t exist.</p>
      <Link to="/">Return home</Link>
    </section>
  )
}

export default App