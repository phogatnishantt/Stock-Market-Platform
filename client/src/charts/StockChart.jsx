import { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const MOCK_DATA = [
  { day: 'Mon', price: 120 },
  { day: 'Tue', price: 140 },
  { day: 'Wed', price: 150 },
  { day: 'Thu', price: 170 },
  { day: 'Fri', price: 190 },
]

function StockChart({ symbol }) {
  const [data, setData] = useState(MOCK_DATA)

  useEffect(() => {
    if (symbol) fetchHistory()
  }, [symbol])

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/stocks/${symbol}/history`)
      if (res.data && res.data.length) setData(res.data)
    } catch {
      setData(MOCK_DATA)
    }
  }

  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="day" stroke="#6b7280" />
          <YAxis stroke="#6b7280" />
          <Tooltip
            contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
            labelStyle={{ color: '#9ca3af' }}
            itemStyle={{ color: '#00ff88' }}
          />
          <Line type="monotone" dataKey="price" stroke="#00ff88" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

export default StockChart
