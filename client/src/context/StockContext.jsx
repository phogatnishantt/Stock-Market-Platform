import { createContext, useState } from 'react'

export const StockContext = createContext(null)

export function StockProvider({ children }) {
  const [watchlist, setWatchlist] = useState([])
  const [liveData, setLiveData] = useState({})

  const updateLivePrice = (symbol, price) => {
    setLiveData(prev => ({ ...prev, [symbol]: price }))
  }

  return (
    <StockContext.Provider value={{ watchlist, setWatchlist, liveData, updateLivePrice }}>
      {children}
    </StockContext.Provider>
  )
}
