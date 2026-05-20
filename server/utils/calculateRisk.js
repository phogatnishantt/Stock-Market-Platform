exports.sharpeRatio = (returns, riskFreeRate = 0.05) => {
  const avg = returns.reduce((a, b) => a + b, 0) / returns.length
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - avg, 2), 0) / returns.length
  return (avg - riskFreeRate) / Math.sqrt(variance)
}

exports.beta = (stockReturns, marketReturns) => {
  const n = stockReturns.length
  const marketAvg = marketReturns.reduce((a, b) => a + b, 0) / n
  const stockAvg = stockReturns.reduce((a, b) => a + b, 0) / n

  const cov = stockReturns.reduce((sum, r, i) =>
    sum + (r - stockAvg) * (marketReturns[i] - marketAvg), 0) / n

  const varMarket = marketReturns.reduce((sum, r) =>
    sum + Math.pow(r - marketAvg, 2), 0) / n

  return cov / varMarket
}

exports.movingAverage = (prices, period = 5) => {
  const result = []
  for (let i = period - 1; i < prices.length; i++) {
    const slice = prices.slice(i - period + 1, i + 1)
    result.push(slice.reduce((a, b) => a + b, 0) / period)
  }
  return result
}
