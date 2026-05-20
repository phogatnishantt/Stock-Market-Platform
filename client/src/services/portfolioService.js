import api from './api'

export const getPortfolio = async () => {
  const res = await api.get('/api/portfolio')
  return res.data
}

export const buyStock = async (symbol, quantity, price) => {
  const res = await api.post('/api/portfolio/buy', { symbol, quantity, price })
  return res.data
}

export const sellStock = async (symbol, quantity, price) => {
  const res = await api.post('/api/portfolio/sell', { symbol, quantity, price })
  return res.data
}
