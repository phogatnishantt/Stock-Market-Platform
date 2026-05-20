const { PrismaClient } = require('@prisma/client')
const yahooFinance = require('yahoo-finance2').default

const prisma = new PrismaClient()

exports.getPortfolio = async (req, res) => {
  try {
    const userId = req.user.id
    const holdings = await prisma.portfolio.findMany({ where: { userId } })

    const enriched = await Promise.all(holdings.map(async (h) => {
      try {
        const quote = await yahooFinance.quote(h.stockSymbol)
        return {
          symbol: h.stockSymbol,
          quantity: h.quantity,
          buyPrice: h.buyPrice,
          price: quote.regularMarketPrice,
          change: quote.regularMarketChangePercent,
        }
      } catch {
        return { symbol: h.stockSymbol, quantity: h.quantity, buyPrice: h.buyPrice, price: h.buyPrice, change: 0 }
      }
    }))

    res.json(enriched)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.buyStock = async (req, res) => {
  try {
    const userId = req.user.id
    const { symbol, quantity, price } = req.body

    const existing = await prisma.portfolio.findFirst({
      where: { userId, stockSymbol: symbol }
    })

    if (existing) {
      const newQty = existing.quantity + quantity
      const avgPrice = ((existing.buyPrice * existing.quantity) + (price * quantity)) / newQty
      await prisma.portfolio.update({
        where: { id: existing.id },
        data: { quantity: newQty, buyPrice: avgPrice }
      })
    } else {
      await prisma.portfolio.create({
        data: { userId, stockSymbol: symbol, quantity, buyPrice: price }
      })
    }

    await prisma.transaction.create({
      data: { userId, stockSymbol: symbol, type: 'buy', quantity, price }
    })

    res.json({ message: `Bought ${quantity} shares of ${symbol}` })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.sellStock = async (req, res) => {
  try {
    const userId = req.user.id
    const { symbol, quantity, price } = req.body

    const existing = await prisma.portfolio.findFirst({
      where: { userId, stockSymbol: symbol }
    })

    if (!existing || existing.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient shares' })
    }

    const newQty = existing.quantity - quantity
    if (newQty === 0) {
      await prisma.portfolio.delete({ where: { id: existing.id } })
    } else {
      await prisma.portfolio.update({
        where: { id: existing.id },
        data: { quantity: newQty }
      })
    }

    await prisma.transaction.create({
      data: { userId, stockSymbol: symbol, type: 'sell', quantity, price }
    })

    res.json({ message: `Sold ${quantity} shares of ${symbol}` })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
