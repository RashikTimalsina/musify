import React from 'react'
import { Link } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import assets from '../assets/assets'

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <nav className="flex items-center justify-between border-b border-white/10 bg-[#121212] px-5 py-3">
      <Link to="/" className="flex items-center gap-3">
        <img src={assets.logo} alt="Musify Logo" className="h-10 w-10" />
        <span className="text-xl font-bold text-white">Musify Admin</span>
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white">
          Albums
        </Link>
        <Link to="/songs" className="text-sm font-medium text-gray-300 hover:text-white">
          Songs
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <span className="text-sm text-gray-300">{user?.email}</span>
        <button
          onClick={logout}
          className="flex items-center gap-2 text-sm text-gray-300 hover:text-white"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </nav>
  )
}

export default Navbar
