import TrendingStocks from '../components/TrendingStocks'
import MarketOverview from '../components/MarketOverview'

function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Market Dashboard</h1>
      <MarketOverview />
      <TrendingStocks />
    </div>
  )
}

export default Dashboard
