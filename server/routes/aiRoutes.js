const express = require('express')
const router = express.Router()
const { analyzeSentiment } = require('../controllers/aiController')

router.post('/sentiment', analyzeSentiment)

module.exports = router
