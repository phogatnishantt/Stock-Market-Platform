import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function WatchlistTable() {
  const [watchlist, setWatchlist] = useState([])
  const [symbol, setSymbol] = useState('')

  useEffect(() => {
    fetchWatchlist()
  }, [])

  const fetchWatchlist = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get(`${API_URL}/api/watchlist`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setWatchlist(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const addToWatchlist = async () => {
    if (!symbol) return
    try {
      const token = localStorage.getItem('token')
      await axios.post(`${API_URL}/api/watchlist`, { symbol: symbol.toUpperCase() }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSymbol('')
      fetchWatchlist()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Add symbol (e.g. AAPL)"
          value={symbol}
          onChange={e => setSymbol(e.target.value)}
          className="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 outline-none focus:border-green-400 text-white"
        />
        <button
          onClick={addToWatchlist}
          className="px-6 py-2 bg-green-500 hover:bg-green-600 text-black font-semibold rounded-lg transition"
        >
          Add
        </button>
      </div>

      {watchlist.length === 0 ? (
        <p className="text-gray-400">Your watchlist is empty.</p>
      ) : (
        <table className="w-full bg-gray-900 rounded-xl overflow-hidden">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-800">
              <th className="p-4 text-left">Symbol</th>
              <th className="p-4 text-right">Price</th>
              <th className="p-4 text-right">Change</th>
            </tr>
          </thead>
          <tbody>
            {watchlist.map(item => (
              <tr key={item.symbol} className="border-b border-gray-800 hover:bg-gray-800 transition">
                <td className="p-4 font-bold text-green-400">{item.symbol}</td>
                <td className="p-4 text-right">${item.price?.toFixed(2) || '--'}</td>
                <td className={`p-4 text-right ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {item.change >= 0 ? '+' : ''}{item.change?.toFixed(2) || '0.00'}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}

export default WatchlistTable
