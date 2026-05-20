const yahooFinance = require('yahoo-finance2').default;

exports.getTrendingStocks = async (req, res) => {
  try {
    const symbols = ['AAPL', 'TSLA', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META']
    const data = await Promise.all(symbols.map(symbol => yahooFinance.quote(symbol)))
    res.json(data.map(stock => ({
      symbol: stock.symbol,
      price: stock.regularMarketPrice,
      change: stock.regularMarketChangePercent,
      volume: stock.regularMarketVolume,
    })))
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getStockBySymbol = async (req, res) => {
  try {
    const stock = await yahooFinance.quote(req.params.symbol)
    res.json(stock)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getStockHistory = async (req, res) => {
  try {
    const { symbol } = req.params
    const endDate = new Date()
    const startDate = new Date()
    startDate.setMonth(startDate.getMonth() - 1)

    const result = await yahooFinance.historical(symbol, {
      period1: startDate.toISOString().split('T')[0],
      period2: endDate.toISOString().split('T')[0],
      interval: '1d',
    })

    const formatted = result.map(d => ({
      day: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: d.close,
      open: d.open,
      high: d.high,
      low: d.low,
      volume: d.volume,
    }))

    res.json(formatted)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
