const express = require('express')
const router = express.Router()
const { getTrendingStocks, getStockBySymbol, getStockHistory } = require('../controllers/stockController')

router.get('/trending', getTrendingStocks)
router.get('/:symbol/history', getStockHistory)
router.get('/:symbol', getStockBySymbol)

module.exports = router
