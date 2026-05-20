import api from './api'

export const getTrendingStocks = async () => {
  const res = await api.get('/api/stocks/trending')
  return res.data
}

export const getStockBySymbol = async (symbol) => {
  const res = await api.get(`/api/stocks/${symbol}`)
  return res.data
}

export const getStockHistory = async (symbol) => {
  const res = await api.get(`/api/stocks/${symbol}/history`)
  return res.data
}
