const { getQuote, getHistorical } = require('./yahooService')

exports.getTrending = async (symbols) => {
  const results = await Promise.all(symbols.map(s => getQuote(s)))
  return results.map(stock => ({
    symbol: stock.symbol,
    price: stock.regularMarketPrice,
    change: stock.regularMarketChangePercent,
    volume: stock.regularMarketVolume,
    marketCap: stock.marketCap,
  }))
}

exports.getHistory = async (symbol, days) => {
  const data = await getHistorical(symbol, days)
  return data.map(d => ({
    day: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    price: d.close,
    open: d.open,
    high: d.high,
    low: d.low,
    volume: d.volume,
  }))
}
