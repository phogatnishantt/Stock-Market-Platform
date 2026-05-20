import { ResponsiveContainer, ComposedChart, XAxis, YAxis, Tooltip, CartesianGrid, Bar } from 'recharts'

const mockCandles = [
  { date: 'Mon', open: 150, close: 160, high: 165, low: 148 },
  { date: 'Tue', open: 160, close: 155, high: 162, low: 153 },
  { date: 'Wed', open: 155, close: 170, high: 172, low: 154 },
  { date: 'Thu', open: 170, close: 168, high: 175, low: 166 },
  { date: 'Fri', open: 168, close: 175, high: 178, low: 167 },
]

function CandlestickChart() {
  return (
    <div className="bg-gray-900 p-6 rounded-xl">
      <h3 className="text-lg font-semibold mb-4 text-gray-300">Candlestick (OHLC)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={mockCandles}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="date" stroke="#6b7280" />
          <YAxis stroke="#6b7280" domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
          />
          <Bar dataKey="close" fill="#00ff88" opacity={0.8} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

export default CandlestickChart
