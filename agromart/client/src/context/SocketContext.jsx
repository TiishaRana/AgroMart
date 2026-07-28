import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user } = useAuth();
  const socketRef = useRef(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [newMessage, setNewMessage] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('agromart_token');
    if (!user || !token) {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
      return;
    }

    const socket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('online_users', (users) => setOnlineUsers(users));
    socket.on('receive_message', (msg) => setNewMessage(msg));

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [user]);

  const sendMessage = (data) => socketRef.current?.emit('send_message', data);
  const emitTyping = (receiverId) => socketRef.current?.emit('typing', { receiverId });
  const emitStopTyping = (receiverId) => socketRef.current?.emit('stop_typing', { receiverId });
  const markRead = (senderId) => socketRef.current?.emit('mark_read', { senderId });

  const isOnline = (userId) => onlineUsers.includes(userId);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, onlineUsers, newMessage, isOnline, sendMessage, emitTyping, emitStopTyping, markRead }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used within SocketProvider');
  return ctx;
};
