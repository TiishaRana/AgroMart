import { useEffect, useState, useRef, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { messageAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

export default function ChatPage() {
  const { userId: targetId } = useParams();
  const { user } = useAuth();
  const { socket, newMessage, isOnline, emitTyping, emitStopTyping, markRead } = useSocket();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [activeConv, setActiveConv] = useState(targetId || null);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [partnerTyping, setPartnerTyping] = useState(false);

  const messagesEndRef = useRef(null);
  const typingTimerRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });

  useEffect(() => {
    messageAPI.getConversations().then(({ data }) => setConversations(data.conversations || []));
  }, []);

  useEffect(() => {
    if (!activeConv) return;
    setLoadingMsgs(true);
    messageAPI.getConversation(activeConv)
      .then(({ data }) => {
        setMessages(data.messages || []);
        markRead(activeConv);
      })
      .finally(() => setLoadingMsgs(false));
    if (targetId !== activeConv) navigate(`/chat/${activeConv}`, { replace: true });
  }, [activeConv]);

  useEffect(() => { scrollToBottom(); }, [messages]);

  // Receive real-time messages
  useEffect(() => {
    if (!newMessage) return;
    const convId = [user._id, activeConv].sort().join('_');
    if (newMessage.conversationId === convId) {
      setMessages((prev) => [...prev, newMessage]);
      markRead(activeConv);
    } else {
      // Update unread count in sidebar
      setConversations((prev) => prev.map((c) => {
        if (c.conversationId === newMessage.conversationId) return { ...c, unread: (c.unread || 0) + 1 };
        return c;
      }));
    }
  }, [newMessage]);

  // Typing indicators
  useEffect(() => {
    if (!socket || !activeConv) return;
    const handleTyping = ({ userId }) => { if (userId === activeConv) setPartnerTyping(true); };
    const handleStopTyping = ({ userId }) => { if (userId === activeConv) setPartnerTyping(false); };
    socket.on('user_typing', handleTyping);
    socket.on('user_stop_typing', handleStopTyping);
    return () => { socket.off('user_typing', handleTyping); socket.off('user_stop_typing', handleStopTyping); };
  }, [socket, activeConv]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim() || !activeConv) return;
    const msg = text.trim();
    setText('');
    emitStopTyping(activeConv);

    try {
      const { data } = await messageAPI.send({ receiverId: activeConv, text: msg });
      setMessages((prev) => [...prev, data.message]);
    } catch { /* handled by socket */ }
  };

  const handleTyping = (e) => {
    setText(e.target.value);
    if (activeConv) {
      emitTyping(activeConv);
      clearTimeout(typingTimerRef.current);
      typingTimerRef.current = setTimeout(() => emitStopTyping(activeConv), 1500);
    }
  };

  const getConvPartner = (conv) => {
    const isSender = conv.sender?._id === user._id;
    return isSender ? conv.receiver : conv.sender;
  };

  return (
    <div className="pt-16 min-h-screen bg-cream-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-[calc(100vh-4rem)]">
        <div className="flex gap-4 h-full">
          {/* Sidebar */}
          <div className="w-72 flex-shrink-0 bg-white rounded-2xl shadow-card flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-serif font-bold text-forest-600">Messages</h2>
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.length === 0 ? (
                <div className="p-6 text-center text-gray-400 text-sm">No conversations yet</div>
              ) : (
                conversations.map((conv) => {
                  const partner = getConvPartner(conv);
                  if (!partner) return null;
                  const isActive = activeConv === partner._id;
                  return (
                    <button key={conv.conversationId} onClick={() => setActiveConv(partner._id)}
                      className={`w-full flex items-center gap-3 p-4 text-left transition-colors border-b border-gray-50 last:border-0 ${isActive ? 'bg-forest-600/5 border-l-2 border-l-forest-600' : 'hover:bg-cream-50'}`}>
                      <div className="relative flex-shrink-0">
                        {partner.avatar ? (
                          <img src={partner.avatar} alt={partner.name} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 bg-forest-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {partner.name?.charAt(0)}
                          </div>
                        )}
                        {isOnline(partner._id) && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-gray-700 truncate">{partner.name}</p>
                          {conv.unread > 0 && (
                            <span className="w-5 h-5 bg-terra-500 text-white text-xs rounded-full flex items-center justify-center font-bold flex-shrink-0">
                              {conv.unread}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 truncate">{conv.text}</p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Chat window */}
          <div className="flex-1 bg-white rounded-2xl shadow-card flex flex-col overflow-hidden">
            {!activeConv ? (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
                <div className="text-5xl mb-4">💬</div>
                <p className="font-medium">Select a conversation</p>
                <p className="text-sm">or start chatting from a farmer's product page</p>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="p-4 border-b border-gray-100 flex items-center gap-3">
                  <div className="relative">
                    <div className="w-9 h-9 bg-forest-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {activeConv.charAt(0).toUpperCase()}
                    </div>
                    {isOnline(activeConv) && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-white rounded-full" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold text-forest-600 text-sm">
                      {conversations.find((c) => getConvPartner(c)?._id === activeConv)
                        ? getConvPartner(conversations.find((c) => getConvPartner(c)?._id === activeConv))?.name
                        : 'Conversation'}
                    </p>
                    <p className="text-xs text-gray-400">{isOnline(activeConv) ? '🟢 Online' : 'Offline'}</p>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
                  {loadingMsgs ? (
                    <div className="flex items-center justify-center flex-1">
                      <div className="w-8 h-8 border-4 border-forest-600 border-t-terra-500 rounded-full animate-spin" />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 text-sm">
                      <div className="text-3xl mb-2">👋</div>
                      <p>Start the conversation!</p>
                    </div>
                  ) : (
                    messages.map((msg) => {
                      const isMine = msg.sender?._id === user._id || msg.sender === user._id;
                      return (
                        <div key={msg._id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                          <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                            isMine
                              ? 'bg-forest-600 text-white rounded-br-sm'
                              : 'bg-cream-100 text-gray-700 rounded-bl-sm'
                          }`}>
                            <p>{msg.text}</p>
                            <p className={`text-xs mt-1 ${isMine ? 'text-white/60' : 'text-gray-400'}`}>
                              {new Date(msg.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                              {isMine && <span className="ml-1">{msg.isRead ? '✓✓' : '✓'}</span>}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                  {partnerTyping && (
                    <div className="flex justify-start">
                      <div className="bg-cream-100 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
                        {[0, 1, 2].map((i) => (
                          <div key={i} className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <form onSubmit={handleSend} className="p-4 border-t border-gray-100 flex gap-3">
                  <input
                    value={text}
                    onChange={handleTyping}
                    placeholder="Type your message..."
                    className="flex-1 bg-cream-100 rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-forest-600 transition"
                  />
                  <button type="submit" disabled={!text.trim()}
                    className="w-10 h-10 bg-terra-500 hover:bg-terra-600 disabled:bg-gray-200 text-white rounded-full flex items-center justify-center transition-colors flex-shrink-0">
                    <PaperAirplaneIcon className="w-4 h-4" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
