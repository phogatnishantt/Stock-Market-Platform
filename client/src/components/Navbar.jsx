import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex justify-between items-center px-8 py-4 border-b border-gray-800 sticky top-0 bg-black z-50">
      <Link to="/">
        <h1 className="text-2xl font-bold text-green-400">StockAI</h1>
      </Link>
      <div className="flex gap-6 text-gray-300">
        <Link to="/" className="hover:text-white transition">Dashboard</Link>
        <Link to="/portfolio" className="hover:text-white transition">Portfolio</Link>
        <Link to="/watchlist" className="hover:text-white transition">Watchlist</Link>
        <Link to="/ai" className="hover:text-white transition">AI Insights</Link>
      </div>
      <div className="flex gap-4">
        {user ? (
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm transition"
          >
            Logout
          </button>
        ) : (
          <>
            <Link to="/login" className="px-4 py-2 border border-gray-600 hover:border-gray-400 rounded-lg text-sm transition">
              Login
            </Link>
            <Link to="/signup" className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-sm transition text-black font-semibold">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </div>
  )
}

export default Navbar
