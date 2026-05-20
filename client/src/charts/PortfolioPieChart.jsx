import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['#00ff88', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6']

function PortfolioPieChart({ holdings }) {
  const data = (holdings || []).map(h => ({
    name: h.symbol,
    value: h.quantity * h.price,
  }))

  if (!data.length) return null

  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <h3 className="text-lg font-semibold mb-4 text-gray-300">Allocation</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100}>
            {data.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
            formatter={val => `$${val.toFixed(2)}`}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default PortfolioPieChart
