const yahooFinance = require('yahoo-finance2').default

const SYMBOLS = ['AAPL', 'TSLA', 'MSFT', 'GOOGL', 'NVDA']

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id)

    // Send live price updates every 5 seconds
    const interval = setInterval(async () => {
      try {
        const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
        const quote = await yahooFinance.quote(symbol)
        socket.emit('market-update', {
          symbol: quote.symbol,
          price: quote.regularMarketPrice,
          change: quote.regularMarketChangePercent,
        })
      } catch {
        // Fallback to mock data if API fails
        const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
        socket.emit('market-update', {
          symbol,
          price: +(150 + Math.random() * 100).toFixed(2),
          change: +((Math.random() * 4) - 2).toFixed(2),
        })
      }
    }, 5000)

    socket.on('subscribe', (symbol) => {
      socket.join(symbol)
    })

    socket.on('disconnect', () => {
      clearInterval(interval)
      console.log('Socket disconnected:', socket.id)
    })
  })
}
