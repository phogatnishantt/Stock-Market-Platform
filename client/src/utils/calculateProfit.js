export const calculateProfit = (buyPrice, currentPrice, quantity) => {
  return (currentPrice - buyPrice) * quantity
}

export const calculateProfitPercent = (buyPrice, currentPrice) => {
  return ((currentPrice - buyPrice) / buyPrice) * 100
}

export const calculateSharpeRatio = (returns, riskFreeRate = 0.05) => {
  const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length
  const variance = returns.reduce((sum, r) => sum + Math.pow(r - avgReturn, 2), 0) / returns.length
  const stdDev = Math.sqrt(variance)
  return (avgReturn - riskFreeRate) / stdDev
}

export const calculateMovingAverage = (prices, period = 5) => {
  const result = []
  for (let i = period - 1; i < prices.length; i++) {
    const slice = prices.slice(i - period + 1, i + 1)
    const avg = slice.reduce((a, b) => a + b, 0) / period
    result.push(avg)
  }
  return result
}
