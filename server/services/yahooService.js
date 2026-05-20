const yahooFinance = require('yahoo-finance2').default

exports.getQuote = async (symbol) => {
  return yahooFinance.quote(symbol)
}

exports.getHistorical = async (symbol, days = 30) => {
  const endDate = new Date()
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - days)

  return yahooFinance.historical(symbol, {
    period1: startDate.toISOString().split('T')[0],
    period2: endDate.toISOString().split('T')[0],
    interval: '1d',
  })
}
