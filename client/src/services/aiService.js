import api from './api'

export const getSentiment = async (headline) => {
  const res = await api.post('/api/ai/sentiment', { headline })
  return res.data
}
