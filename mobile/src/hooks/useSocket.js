import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

// Use hardcoded URL since environment variables are causing issues
const BASE_URL = 'http://172.20.10.2:4000';

export function useSocket(token, handlers = {}) {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!token) return;
    const socket = io(BASE_URL, {
      transports: ['websocket'],
      auth: { token }
    });
    socketRef.current = socket;

    // Register handlers
    for (const [event, handler] of Object.entries(handlers)) {
      socket.on(event, handler);
    }

    return () => {
      for (const [event, handler] of Object.entries(handlers)) {
        socket.off(event, handler);
      }
      socket.disconnect();
    };
  }, [token]);

  return socketRef;
}


