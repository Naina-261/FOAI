import { useEffect, useRef, useState } from 'react';
import { X, MessageCircle, Trash2 } from 'lucide-react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import { callAI, buildAIContext } from '../../services/aiApi';
import { getChatHistory, setChatHistory } from '../../utils/localStorage';
import { CHAT_MAX_MESSAGES } from '../../utils/constants';
import toast from 'react-hot-toast';

const ChatBot = ({ issData, astronauts, news }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load chat history on mount
  useEffect(() => {
    const savedMessages = getChatHistory();
    if (savedMessages && savedMessages.length > 0) {
      setMessages(savedMessages);
    }
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Save messages to localStorage
  useEffect(() => {
    if (messages.length > 0) {
      setChatHistory(messages);
    }
  }, [messages]);

  const handleSendMessage = async (text) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage].slice(-CHAT_MAX_MESSAGES));
    setLoading(true);

    try {
      // Build context from dashboard data
      const context = buildAIContext(
        issData?.position ? {
          latitude: issData.position.latitude,
          longitude: issData.position.longitude,
          speed: issData.position.speed,
          location: issData.locationName,
        } : null,
        astronauts,
        news
      );

      // Call AI
      const aiResponse = await callAI(text, context);

      // Add AI message
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        text: aiResponse,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage].slice(-CHAT_MAX_MESSAGES));
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get AI response');
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 2,
          sender: 'ai',
          text: 'I only answer using dashboard data.',
          timestamp: new Date(),
        },
      ].slice(-CHAT_MAX_MESSAGES));
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setChatHistory([]);
    toast.success('Chat history cleared');
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all flex items-center justify-center z-40"
          aria-label="Open chat"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-96 bg-white dark:bg-gray-800 rounded-lg shadow-xl flex flex-col z-50 border border-gray-200 dark:border-gray-700 animate-in fade-in slide-in-from-bottom-4">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5" />
              Dashboard Assistant
            </h3>
            <div className="flex gap-2">
              <button
                onClick={handleClearChat}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
                title="Clear chat"
              >
                <Trash2 className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center">
                <div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">Dashboard assistant ready</p>
                  <p className="text-xs text-gray-500 dark:text-gray-500">
                    Ask me about the ISS or latest news
                  </p>
                </div>
              </div>
            ) : (
              <div>
                {messages.map(message => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                {loading && (
                  <div className="flex justify-start mb-4">
                    <div className="px-4 py-3 rounded-lg rounded-bl-none bg-gray-200 dark:bg-gray-700">
                      <div className="flex gap-1">
                        <span className="h-2 w-2 rounded-full bg-gray-500 animate-bounce" />
                        <span className="h-2 w-2 rounded-full bg-gray-500 animate-bounce [animation-delay:120ms]" />
                        <span className="h-2 w-2 rounded-full bg-gray-500 animate-bounce [animation-delay:240ms]" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <ChatInput onSendMessage={handleSendMessage} loading={loading} />
        </div>
      )}
    </>
  );
};

export default ChatBot;
