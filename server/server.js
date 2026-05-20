require('dotenv').config()
const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')

const stockRoutes = require('./routes/stockRoutes')
const authRoutes = require('./routes/authRoutes')
const portfolioRoutes = require('./routes/portfolioRoutes')
const watchlistRoutes = require('./routes/watchlistRoutes')
const aiRoutes = require('./routes/aiRoutes')
const { errorHandler } = require('./middleware/errorMiddleware')
const stockSocket = require('./websocket/stockSocket')

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: { origin: '*' }
})

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/stocks', stockRoutes)
app.use('/api/portfolio', portfolioRoutes)
app.use('/api/watchlist', watchlistRoutes)
app.use('/api/ai', aiRoutes)

// Health check
app.get('/health', (req, res) => res.json({ status: 'OK' }))

// WebSocket
stockSocket(io)

// Error handler
app.use(errorHandler)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
