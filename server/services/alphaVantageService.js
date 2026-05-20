const axios = require('axios')

const BASE_URL = 'https://www.alphavantage.co/query'
const API_KEY = process.env.ALPHA_VANTAGE_KEY

exports.getDailyTimeSeries = async (symbol) => {
  const res = await axios.get(BASE_URL, {
    params: {
      function: 'TIME_SERIES_DAILY',
      symbol,
      apikey: API_KEY,
    }
  })
  return res.data
}

exports.getCompanyOverview = async (symbol) => {
  const res = await axios.get(BASE_URL, {
    params: {
      function: 'OVERVIEW',
      symbol,
      apikey: API_KEY,
    }
  })
  return res.data
}
