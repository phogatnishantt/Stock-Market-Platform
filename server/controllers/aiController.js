const { getSentiment } = require('../services/aiService')

exports.analyzeSentiment = async (req, res) => {
  try {
    const { headline } = req.body
    if (!headline) return res.status(400).json({ message: 'Headline is required' })

    const result = await getSentiment(headline)
    res.json(result)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}
