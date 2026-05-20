import { Link } from 'react-router-dom'

const navItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Watchlist', path: '/watchlist' },
  { label: 'AI Insights', path: '/ai' },
]

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-gray-950 border-r border-gray-800 p-6">
      <nav className="flex flex-col gap-3 mt-4">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className="px-4 py-3 rounded-lg text-gray-400 hover:bg-gray-800 hover:text-white transition"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
