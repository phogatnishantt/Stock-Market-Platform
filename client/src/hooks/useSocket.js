import { useEffect, useRef } from 'react'
import { io } from 'socket.io-client'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

export function useSocket(onMarketUpdate) {
  const socketRef = useRef(null)

  useEffect(() => {
    socketRef.current = io(SOCKET_URL)

    socketRef.current.on('market-update', (data) => {
      if (onMarketUpdate) onMarketUpdate(data)
    })

    return () => {
      socketRef.current.disconnect()
    }
  }, [])

  return socketRef.current
}
