const redis = require('redis')

const client = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
})

client.on('error', (err) => console.error('Redis error:', err))
client.on('connect', () => console.log('Redis connected'))

client.connect().catch(console.error)

exports.getCache = async (key) => {
  try {
    const data = await client.get(key)
    return data ? JSON.parse(data) : null
  } catch {
    return null
  }
}

exports.setCache = async (key, value, ttlSeconds = 60) => {
  try {
    await client.setEx(key, ttlSeconds, JSON.stringify(value))
  } catch (err) {
    console.error('Redis set error:', err)
  }
}

exports.client = client
