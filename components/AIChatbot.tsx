import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Mic,
  MicOff,
  AlertCircle,
  Calendar,
  FileText,
  Activity,
  Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { ChatMessage } from '@/types';

interface AIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'ai',
      message: "Hello! I'm your AI healthcare assistant. How can I help you today?",
      timestamp: new Date().toISOString(),
      type: 'text',
      suggestions: [
        'Book an appointment',
        'Check my symptoms',
        'View my reports',
        'Emergency help',
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      message: messageText,
      timestamp: new Date().toISOString(),
      type: 'text',
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(messageText);
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();

    // Symptom check
    if (lowerMessage.includes('symptom') || lowerMessage.includes('sick') || lowerMessage.includes('pain')) {
      return {
        id: Date.now().toString(),
        sender: 'ai',
        message: "I can help you check your symptoms. Please describe what you're experiencing, including:",
        timestamp: new Date().toISOString(),
        type: 'text',
        suggestions: ['Location of pain', 'Duration', 'Severity (1-10)', 'Other symptoms'],
      };
    }

    // Appointment booking
    if (lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
      return {
        id: Date.now().toString(),
        sender: 'ai',
        message: "I can help you book an appointment. What type of specialist would you like to see?",
        timestamp: new Date().toISOString(),
        type: 'text',
        suggestions: ['Cardiologist', 'General Physician', 'Orthopedic', 'Dermatologist'],
        action: {
          type: 'book_appointment',
        },
      };
    }

    // View reports
    if (lowerMessage.includes('report') || lowerMessage.includes('result') || lowerMessage.includes('test')) {
      return {
        id: Date.now().toString(),
        sender: 'ai',
        message: "I found 3 recent lab reports in your records. Would you like me to summarize them?",
        timestamp: new Date().toISOString(),
        type: 'text',
        suggestions: ['View all reports', 'Latest report summary', 'Blood test results'],
        action: {
          type: 'view_report',
        },
      };
    }

    // Emergency
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent') || lowerMessage.includes('help')) {
      return {
        id: Date.now().toString(),
        sender: 'ai',
        message: "🚨 This appears to be an emergency situation. I'm connecting you to our emergency response team immediately. Meanwhile, please call 911 if you're experiencing a life-threatening emergency.",
        timestamp: new Date().toISOString(),
        type: 'text',
        action: {
          type: 'emergency',
        },
      };
    }

    // Default response
    return {
      id: Date.now().toString(),
      sender: 'ai',
      message: "I understand you're asking about healthcare. Here's how I can assist you:",
      timestamp: new Date().toISOString(),
      type: 'text',
      suggestions: [
        'Book appointment',
        'Check symptoms',
        'View medical records',
        'Prescription refills',
        'Health tips',
      ],
    };
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  const toggleVoiceRecording = () => {
    setIsRecording(!isRecording);
    // Implement actual voice recording logic here
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 w-96 h-[600px] bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-neutral-200 dark:border-neutral-700 z-50"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-primary-600 to-secondary-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">AI Health Assistant</h3>
                <div className="flex items-center gap-1 text-xs opacity-90">
                  <span className="w-2 h-2 rounded-full bg-success-400 animate-pulse"></span>
                  <span>Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/10 rounded-lg"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
                  {message.sender === 'ai' && (
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500 flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400">AI Assistant</span>
                    </div>
                  )}
                  
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.sender === 'user'
                        ? 'bg-primary-600 text-white rounded-tr-sm'
                        : 'bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-tl-sm'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{message.message}</p>
                    
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="px-3 py-1.5 rounded-full bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors border border-neutral-200 dark:border-neutral-600"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <span className="text-xs text-neutral-400 mt-1 block">
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-neutral-100 dark:bg-neutral-700 rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-2 h-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }}></span>
                  </div>
                  <span className="text-xs text-neutral-500">AI is thinking...</span>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900/50 border-t border-neutral-200 dark:border-neutral-700">
            <div className="flex gap-2">
              <button className="flex-1 p-2 rounded-lg hover:bg-white dark:hover:bg-neutral-800 transition-colors text-neutral-600 dark:text-neutral-400 text-xs flex items-center justify-center gap-1">
                <Calendar size={14} />
                <span>Book</span>
              </button>
              <button className="flex-1 p-2 rounded-lg hover:bg-white dark:hover:bg-neutral-800 transition-colors text-neutral-600 dark:text-neutral-400 text-xs flex items-center justify-center gap-1">
                <FileText size={14} />
                <span>Reports</span>
              </button>
              <button className="flex-1 p-2 rounded-lg hover:bg-white dark:hover:bg-neutral-800 transition-colors text-neutral-600 dark:text-neutral-400 text-xs flex items-center justify-center gap-1">
                <Activity size={14} />
                <span>Symptoms</span>
              </button>
              <button className="flex-1 p-2 rounded-lg hover:bg-danger-50 dark:hover:bg-danger-900/20 transition-colors text-danger-600 text-xs flex items-center justify-center gap-1">
                <AlertCircle size={14} />
                <span>Emergency</span>
              </button>
            </div>
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800">
            <div className="flex items-center gap-2">
              <button
                onClick={toggleVoiceRecording}
                className={`p-2 rounded-lg transition-colors ${
                  isRecording
                    ? 'bg-danger-100 text-danger-600 dark:bg-danger-900/30'
                    : 'text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
              >
                {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="p-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send size={20} />
              </button>
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700">
            <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center">
              🔒 HIPAA Compliant • End-to-end Encrypted
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Floating Chatbot Button Component
export const ChatbotButton: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary-600 to-secondary-600 text-white shadow-lg hover:shadow-xl transition-shadow flex items-center justify-center group z-40"
    >
      <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 w-4 h-4 bg-danger-500 rounded-full flex items-center justify-center text-xs font-bold">
        1
      </span>
    </motion.button>
  );
};
