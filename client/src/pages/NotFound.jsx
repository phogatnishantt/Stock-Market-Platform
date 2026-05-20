import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-8xl font-bold text-green-400">404</h1>
      <p className="text-2xl mt-4 text-gray-400">Page not found</p>
      <Link to="/" className="mt-6 px-6 py-3 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition">
        Back to Dashboard
      </Link>
    </div>
  )
}

export default NotFound
