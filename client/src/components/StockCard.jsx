import { Link } from 'react-router-dom'

function StockCard({ symbol, price, change }) {
  const isUp = change >= 0

  return (
    <Link to={`/stock/${symbol}`}>
      <div className="bg-gray-900 p-5 rounded-xl hover:bg-gray-800 transition cursor-pointer border border-gray-800">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-bold text-green-400">{symbol}</h2>
          <span className={`text-sm px-2 py-1 rounded ${isUp ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
            {isUp ? '▲' : '▼'} {Math.abs(change)?.toFixed(2)}%
          </span>
        </div>
        <p className="text-2xl font-semibold mt-2">${price?.toFixed(2)}</p>
      </div>
    </Link>
  )
}

export default StockCard
