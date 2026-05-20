const { PrismaClient } = require('@prisma/client')
const yahooFinance = require('yahoo-finance2').default

const prisma = new PrismaClient()

exports.getWatchlist = async (req, res) => {
  try {
    const userId = req.user.id
    const items = await prisma.watchlist.findMany({ where: { userId } })

    const enriched = await Promise.all(items.map(async (item) => {
      try {
        const quote = await yahooFinance.quote(item.stockSymbol)
        return {
          symbol: item.stockSymbol,
          price: quote.regularMarketPrice,
          change: quote.regularMarketChangePercent,
        }
      } catch {
        return { symbol: item.stockSymbol, price: null, change: null }
      }
    }))

    res.json(enriched)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.addToWatchlist = async (req, res) => {
  try {
    const userId = req.user.id
    const { symbol } = req.body

    await prisma.watchlist.upsert({
      where: { userId_stockSymbol: { userId, stockSymbol: symbol } },
      update: {},
      create: { userId, stockSymbol: symbol }
    })

    res.json({ message: `${symbol} added to watchlist` })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.removeFromWatchlist = async (req, res) => {
  try {
    const userId = req.user.id
    const { symbol } = req.params

    await prisma.watchlist.deleteMany({
      where: { userId, stockSymbol: symbol }
    })

    res.json({ message: `${symbol} removed from watchlist` })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
