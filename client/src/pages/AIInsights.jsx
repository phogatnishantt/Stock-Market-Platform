import { useState } from 'react'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function AIInsights() {
  const [headline, setHeadline] = useState('')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const analyzeSentiment = async () => {
    if (!headline) return
    setLoading(true)
    try {
      const res = await axios.post(`${API_URL}/api/ai/sentiment`, { headline })
      setResult(res.data)
    } catch (err) {
      setResult({ error: 'Failed to analyze sentiment.' })
    } finally {
      setLoading(false)
    }
  }

  const getSentimentColor = (label) => {
    if (!label) return 'text-gray-400'
    const l = label.toLowerCase()
    if (l.includes('positive')) return 'text-green-400'
    if (l.includes('negative')) return 'text-red-400'
    return 'text-yellow-400'
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-2">AI Sentiment Analysis</h1>
      <p className="text-gray-400 mb-8">Enter a market headline to analyze its sentiment using AI.</p>

      <div className="bg-gray-900 p-6 rounded-xl max-w-2xl">
        <textarea
          placeholder="e.g. Apple posts record earnings, beats analyst estimates"
          value={headline}
          onChange={e => setHeadline(e.target.value)}
          rows={3}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 outline-none focus:border-green-400 text-white resize-none"
        />
        <button
          onClick={analyzeSentiment}
          disabled={loading}
          className="mt-4 px-6 py-2 bg-green-500 hover:bg-green-600 text-black font-bold rounded-lg transition disabled:opacity-50"
        >
          {loading ? 'Analyzing...' : 'Analyze'}
        </button>

        {result && (
          <div className="mt-6 p-4 bg-gray-800 rounded-lg">
            {result.error ? (
              <p className="text-red-400">{result.error}</p>
            ) : (
              result.map((item, i) => (
                <div key={i} className="flex justify-between items-center py-1">
                  <span className={`font-bold ${getSentimentColor(item.label)}`}>{item.label}</span>
                  <span className="text-gray-400">{(item.score * 100).toFixed(1)}%</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AIInsights
