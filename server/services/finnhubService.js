const axios = require('axios')

const BASE_URL = 'https://finnhub.io/api/v1'
const API_KEY = process.env.FINNHUB_KEY

exports.getNews = async (symbol) => {
  const today = new Date().toISOString().split('T')[0]
  const weekAgo = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]

  const res = await axios.get(`${BASE_URL}/company-news`, {
    params: { symbol, from: weekAgo, to: today, token: API_KEY }
  })
  return res.data
}

exports.getQuote = async (symbol) => {
  const res = await axios.get(`${BASE_URL}/quote`, {
    params: { symbol, token: API_KEY }
  })
  return res.data
}
