import Dashboard from './pages/Dashboard'
import Portfolio from './pages/Portfolio'
import Watchlist from './pages/Watchlist'
import StockDetail from './pages/StockDetail'
import AIInsights from './pages/AIInsights'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'

const routes = [
  { path: '/', element: <Dashboard /> },
  { path: '/portfolio', element: <Portfolio /> },
  { path: '/watchlist', element: <Watchlist /> },
  { path: '/stock/:symbol', element: <StockDetail /> },
  { path: '/ai', element: <AIInsights /> },
  { path: '/login', element: <Login /> },
  { path: '/signup', element: <Signup /> },
  { path: '*', element: <NotFound /> },
]

export default routes
