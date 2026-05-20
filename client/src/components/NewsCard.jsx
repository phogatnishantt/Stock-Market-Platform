function NewsCard({ title, source, time, url, sentiment }) {
  const sentimentColor = {
    positive: 'text-green-400',
    negative: 'text-red-400',
    neutral: 'text-gray-400',
  }

  return (
    <a href={url} target="_blank" rel="noopener noreferrer">
      <div className="bg-gray-900 p-4 rounded-xl hover:bg-gray-800 transition border border-gray-800">
        <p className="text-sm text-gray-500">{source} · {time}</p>
        <h3 className="mt-1 font-semibold text-white leading-snug">{title}</h3>
        {sentiment && (
          <p className={`text-sm mt-2 ${sentimentColor[sentiment] || 'text-gray-400'}`}>
            Sentiment: {sentiment}
          </p>
        )}
      </div>
    </a>
  )
}

export default NewsCard
