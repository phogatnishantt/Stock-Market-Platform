import { useEffect, useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function PortfolioTable() {
  const [holdings, setHoldings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPortfolio()
  }, [])

  const fetchPortfolio = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await axios.get(`${API_URL}/api/portfolio`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setHoldings(res.data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <p className="text-gray-400">Loading portfolio...</p>
  if (!holdings.length) return <p className="text-gray-400">No holdings yet. Start trading!</p>

  const totalValue = holdings.reduce((sum, h) => sum + h.quantity * h.price, 0)

  return (
    <div>
      <div className="mb-4 p-4 bg-gray-900 rounded-xl inline-block">
        <p className="text-gray-400 text-sm">Total Portfolio Value</p>
        <p className="text-3xl font-bold text-green-400">${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
      </div>
      <table className="w-full bg-gray-900 rounded-xl overflow-hidden">
        <thead>
          <tr className="text-gray-400 text-sm border-b border-gray-800">
            <th className="p-4 text-left">Stock</th>
            <th className="p-4 text-right">Quantity</th>
            <th className="p-4 text-right">Buy Price</th>
            <th className="p-4 text-right">Current Price</th>
            <th className="p-4 text-right">P&L</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map(stock => {
            const pnl = (stock.price - stock.buyPrice) * stock.quantity
            return (
              <tr key={stock.symbol} className="border-b border-gray-800 hover:bg-gray-800 transition">
                <td className="p-4 font-bold text-green-400">{stock.symbol}</td>
                <td className="p-4 text-right">{stock.quantity}</td>
                <td className="p-4 text-right">${stock.buyPrice?.toFixed(2)}</td>
                <td className="p-4 text-right">${stock.price?.toFixed(2)}</td>
                <td className={`p-4 text-right font-semibold ${pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default PortfolioTable
