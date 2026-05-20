const axios = require('axios')

exports.getSentiment = async (headline) => {
  const response = await axios.post(
    'https://api-inference.huggingface.co/models/cardiffnlp/twitter-roberta-base-sentiment',
    { inputs: headline },
    {
      headers: {
        Authorization: `Bearer ${process.env.HF_TOKEN}`
      }
    }
  )
  // Returns array of [{label, score}]
  return response.data[0]
}
