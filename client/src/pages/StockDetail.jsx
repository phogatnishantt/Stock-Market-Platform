import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import StockChart from '../charts/StockChart'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function StockDetail() {
  const { symbol } = useParams()
  const [stock, setStock] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchStock()
  }, [symbol])

  const fetchStock = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/stocks/${symbol}`)
      setStock(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleTrade = async (type) => {
    try {
      const token = localStorage.getItem('token')
      await axios.post(`${API_URL}/api/portfolio/${type}`, {
        symbol,
        quantity,
        price: stock?.regularMarketPrice
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setMessage(`${type === 'buy' ? 'Bought' : 'Sold'} ${quantity} shares of ${symbol}!`)
    } catch (err) {
      setMessage('Trade failed. Please try again.')
    }
  }

  return (
    <div className="p-8">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-4xl font-bold">{symbol}</h1>
          {stock && (
            <p className="text-2xl text-green-400 mt-1">${stock.regularMarketPrice?.toFixed(2)}</p>
          )}
        </div>
        <div className="flex gap-3 items-center">
          <input
            type="number"
            min="1"
            value={quantity}
            onChange={e => setQuantity(Number(e.target.value))}
            className="w-20 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-white outline-none"
          />
          <button
            onClick={() => handleTrade('buy')}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition"
          >
            Buy
          </button>
          <button
            onClick={() => handleTrade('sell')}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition"
          >
            Sell
          </button>
        </div>
      </div>
      {message && <p className="text-yellow-400 mb-4">{message}</p>}
      <StockChart symbol={symbol} />
    </div>
  )
}

export default StockDetail
