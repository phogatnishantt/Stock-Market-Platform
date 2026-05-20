import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function TrendingStocks() {
  const [stocks, setStocks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStocks()
  }, [])

  const fetchStocks = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/stocks/trending`)
      setStocks(res.data)
    } catch (err) {
      console.error('Failed to fetch stocks:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p className="text-gray-400 mt-8">Loading trending stocks...</p>

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4 mt-8">Trending Stocks</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stocks.map(stock => (
          <Link to={`/stock/${stock.symbol}`} key={stock.symbol}>
            <div className="bg-gray-900 p-5 rounded-xl hover:bg-gray-800 transition cursor-pointer">
              <h2 className="text-xl font-bold text-green-400">{stock.symbol}</h2>
              <p className="text-2xl font-semibold mt-1">${stock.price?.toFixed(2)}</p>
              <p className={`text-sm mt-1 ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stock.change >= 0 ? '+' : ''}{stock.change?.toFixed(2)}%
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default TrendingStocks
