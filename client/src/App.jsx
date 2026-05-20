import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Portfolio from './pages/Portfolio'
import Watchlist from './pages/Watchlist'
import StockDetail from './pages/StockDetail'
import AIInsights from './pages/AIInsights'
import Login from './pages/Login'
import Signup from './pages/Signup'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import { AuthProvider } from './context/AuthContext'
import { StockProvider } from './context/StockContext'

function App() {
  return (
    <AuthProvider>
      <StockProvider>
        <div className="min-h-screen bg-black text-white">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/watchlist" element={<Watchlist />} />
            <Route path="/stock/:symbol" element={<StockDetail />} />
            <Route path="/ai" element={<AIInsights />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </StockProvider>
    </AuthProvider>
  )
}

export default App
