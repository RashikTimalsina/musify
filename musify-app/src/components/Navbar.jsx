import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Home, Search, LogOut, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import assets from '../assets/assets'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchText, setSearchText] = useState('')

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const trimmed = searchText.trim()
    navigate(trimmed ? `/?q=${encodeURIComponent(trimmed)}` : '/')
  }

  const handleClearSearch = () => {
    setSearchText('')
    navigate('/')
  }

  return (
    <nav className="flex items-center justify-between px-5 py-1">
      <Link to="/" className="flex items-center gap-3">
        <img src={assets.logo} alt="Musify Logo" className="h-11 w-11" />
        <span className="text-2xl font-bold text-white">Musify</span>
      </Link>

      <div className="flex items-center gap-3">
        <Link
          to="/"
          aria-label="Home"
          className="rounded-full p-3 text-gray-300 hover:bg-white/10 hover:text-white"
        >
          <Home size={26} />
        </Link>

        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="What do you want to listen to?"
              className="w-64 rounded-full bg-white/10 py-2 pl-4 pr-9 text-sm text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {searchText && (
              <button
                type="button"
                onClick={handleClearSearch}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:text-white"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button
            type="submit"
            aria-label="Search"
            className="rounded-full p-3 text-gray-300 hover:bg-white/10 hover:text-white"
          >
            <Search size={26} />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-6">
        {user && <span className="text-base text-gray-300">{user.email}</span>}
        <button
          onClick={logout}
          className="flex items-center gap-2 text-base text-gray-300 hover:text-white"
        >
          <LogOut size={22} />
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
