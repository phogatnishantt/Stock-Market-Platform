function MarketOverview() {
  const indices = [
    { name: 'S&P 500', value: '5,204.34', change: '+0.74%', up: true },
    { name: 'NASDAQ', value: '16,396.83', change: '+1.10%', up: true },
    { name: 'DOW JONES', value: '39,512.84', change: '+0.32%', up: true },
    { name: 'VIX', value: '13.49', change: '-2.11%', up: false },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {indices.map(index => (
        <div key={index.name} className="bg-gray-900 p-4 rounded-xl">
          <p className="text-gray-400 text-sm">{index.name}</p>
          <p className="text-xl font-bold mt-1">{index.value}</p>
          <p className={`text-sm mt-1 ${index.up ? 'text-green-400' : 'text-red-400'}`}>{index.change}</p>
        </div>
      ))}
    </div>
  )
}

export default MarketOverview
