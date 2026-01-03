import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Send,
  Mic,
  Paperclip,
  User,
  Bot,
  Sparkles,
  TrendingUp,
  FileText,
  Activity,
  AlertCircle,
  CheckCircle,
  Clock,
  Search,
  ArrowLeft,
  Maximize2,
  Minimize2,
  Download,
  Share2,
  Copy,
  MoreVertical,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  suggestions?: string[];
  attachments?: { name: string; type: string }[];
  insights?: {
    type: 'diagnosis' | 'treatment' | 'research' | 'analysis';
    title: string;
    confidence: number;
    details: string;
  }[];
}

export default function AIAssistant() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'ai',
      content: "Hello! I'm your AI Medical Assistant. I can help you with diagnosis support, treatment recommendations, medical research, patient data analysis, and more. How can I assist you today?",
      timestamp: new Date(),
      suggestions: [
        'Analyze patient symptoms',
        'Treatment recommendations',
        'Drug interactions check',
        'Latest medical research',
      ],
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
        insights: generateInsights(inputMessage),
        suggestions: generateSuggestions(inputMessage),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const generateAIResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('symptom') || lowerQuery.includes('diagnosis')) {
      return "Based on the symptoms you've described, I recommend conducting the following tests:\n\n1. Complete Blood Count (CBC) - to check for infection or anemia\n2. Chest X-ray - to rule out respiratory issues\n3. ECG - to assess cardiac function\n\nThe symptoms suggest a possible respiratory infection, but we should rule out cardiac involvement. I recommend immediate consultation with a pulmonologist.";
    }

    if (lowerQuery.includes('treatment') || lowerQuery.includes('medication')) {
      return "For this condition, here are the recommended treatment options:\n\n**First-line treatment:**\n- Antibiotic therapy (Azithromycin 500mg for 5 days)\n- Rest and hydration\n- Fever management with acetaminophen\n\n**Monitoring:**\n- Follow-up in 3-5 days\n- Watch for warning signs (difficulty breathing, persistent fever)\n\nPlease check for drug allergies and interactions before prescribing.";
    }

    if (lowerQuery.includes('research') || lowerQuery.includes('study')) {
      return "Here are the latest medical research findings relevant to your query:\n\n📚 **Recent Studies:**\n1. 'Efficacy of Early Intervention in Acute Cases' - NEJM 2024\n2. 'Novel Biomarkers for Disease Prediction' - Lancet 2024\n3. 'AI-Driven Diagnostic Accuracy Study' - JAMA 2024\n\nWould you like detailed summaries of any of these studies?";
    }

    if (lowerQuery.includes('patient') || lowerQuery.includes('analyze')) {
      return "I've analyzed the patient data. Here's my assessment:\n\n**Key Findings:**\n✓ Vitals are mostly stable\n⚠️ Slight elevation in blood pressure\n⚠️ Temperature trending upward\n\n**Recommendations:**\n1. Monitor BP every 4 hours\n2. Continue antipyretic therapy\n3. Schedule cardiology consult if BP remains elevated\n\n**Risk Factors:**\n- History of hypertension\n- Age-related cardiovascular risk\n\nWould you like me to generate a detailed report?";
    }

    return "I understand your question. I'm analyzing the information and cross-referencing with current medical guidelines. Could you provide more specific details about:\n\n• Patient age and medical history\n• Current medications\n• Timeline of symptoms\n• Any relevant test results\n\nThis will help me provide more accurate recommendations.";
  };

  const generateInsights = (query: string): Message['insights'] => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('symptom') || lowerQuery.includes('diagnosis')) {
      return [
        {
          type: 'diagnosis',
          title: 'Possible Respiratory Infection',
          confidence: 85,
          details: 'Based on symptom pattern analysis',
        },
        {
          type: 'analysis',
          title: 'Vital Signs Trending',
          confidence: 78,
          details: 'Temperature elevation pattern suggests infection',
        },
      ];
    }

    if (lowerQuery.includes('treatment')) {
      return [
        {
          type: 'treatment',
          title: 'Evidence-Based Protocol',
          confidence: 92,
          details: 'Recommended by WHO guidelines 2024',
        },
      ];
    }

    return undefined;
  };

  const generateSuggestions = (query: string): string[] => {
    const lowerQuery = query.toLowerCase();

    if (lowerQuery.includes('symptom')) {
      return [
        'Order recommended tests',
        'Check drug interactions',
        'View similar cases',
        'Generate patient report',
      ];
    }

    if (lowerQuery.includes('treatment')) {
      return [
        'Check for contraindications',
        'Alternative treatment options',
        'View prescription template',
        'Set medication reminders',
      ];
    }

    return [
      'View patient history',
      'Search medical literature',
      'Generate summary report',
      'Schedule follow-up',
    ];
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const quickActions = [
    { icon: <Activity />, label: 'Symptom Analysis', color: 'bg-primary-100 text-primary-600' },
    { icon: <FileText />, label: 'Drug Interactions', color: 'bg-secondary-100 text-secondary-600' },
    { icon: <TrendingUp />, label: 'Patient Trends', color: 'bg-accent-100 text-accent-600' },
    { icon: <Search />, label: 'Research Papers', color: 'bg-success-100 text-success-600' },
  ];

  return (
    <div className={`${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'} bg-neutral-50 dark:bg-neutral-900 flex flex-col`}>
      {/* Header */}
      <div className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={() => router.back()}>
                <ArrowLeft size={20} />
              </Button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                    AI Medical Assistant
                    <Badge variant="success">
                      <Sparkles size={12} className="mr-1" />
                      Online
                    </Badge>
                  </h1>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Powered by Advanced Medical AI • HIPAA Compliant
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                onClick={() => setIsFullscreen(!isFullscreen)}
                leftIcon={isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              >
                {isFullscreen ? 'Exit' : 'Fullscreen'}
              </Button>
              <Button variant="outline" leftIcon={<Download size={18} />}>
                Export Chat
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full">
          {/* Quick Actions */}
          {messages.length === 1 && (
            <div className="p-6 flex-shrink-0">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {quickActions.map((action, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card
                      padding="md"
                      hover
                      className="cursor-pointer text-center"
                      onClick={() => setInputMessage(action.label)}
                    >
                      <div className={`w-12 h-12 rounded-full ${action.color} dark:bg-opacity-20 flex items-center justify-center mx-auto mb-3`}>
                        {action.icon}
                      </div>
                      <p className="font-medium text-sm text-neutral-900 dark:text-white">
                        {action.label}
                      </p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <AnimatePresence>
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-4 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                >
                  {/* Avatar */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user'
                      ? 'bg-primary-600'
                      : 'bg-gradient-to-br from-primary-500 to-secondary-500'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="w-5 h-5 text-white" />
                    ) : (
                      <Bot className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Message Content */}
                  <div className={`flex-1 max-w-3xl ${message.type === 'user' ? 'items-end' : 'items-start'} flex flex-col`}>
                    <Card
                      padding="md"
                      className={`${
                        message.type === 'user'
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'bg-white dark:bg-neutral-800'
                      }`}
                    >
                      <p className="whitespace-pre-line">{message.content}</p>

                      {/* Insights */}
                      {message.insights && message.insights.length > 0 && (
                        <div className="mt-4 space-y-2">
                          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                            <Sparkles size={16} />
                            AI Insights
                          </p>
                          {message.insights.map((insight, idx) => (
                            <div
                              key={idx}
                              className="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-700"
                            >
                              <div className="flex items-center justify-between mb-1">
                                <p className="font-medium text-sm text-neutral-900 dark:text-white">
                                  {insight.title}
                                </p>
                                <Badge
                                  variant={
                                    insight.confidence > 80
                                      ? 'success'
                                      : insight.confidence > 60
                                      ? 'warning'
                                      : 'info'
                                  }
                                >
                                  {insight.confidence}% confidence
                                </Badge>
                              </div>
                              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                                {insight.details}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Suggestions */}
                      {message.suggestions && message.suggestions.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                            Suggested Actions:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {message.suggestions.map((suggestion, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className="px-3 py-1.5 text-sm bg-neutral-100 dark:bg-neutral-700 text-neutral-900 dark:text-white rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </Card>

                    {/* Timestamp */}
                    <p className="text-xs text-neutral-500 mt-1 px-2">
                      {message.timestamp.toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>

                  {/* Actions */}
                  {message.type === 'ai' && (
                    <div className="flex flex-col gap-1">
                      <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded transition-colors">
                        <Copy size={16} className="text-neutral-400" />
                      </button>
                      <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded transition-colors">
                        <Share2 size={16} className="text-neutral-400" />
                      </button>
                      <button className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded transition-colors">
                        <MoreVertical size={16} className="text-neutral-400" />
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <Card padding="md">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </Card>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 p-4 flex-shrink-0">
            <div className="max-w-4xl mx-auto">
              <div className="flex gap-3 items-end">
                <Button variant="ghost" className="mb-2">
                  <Paperclip size={20} />
                </Button>

                <div className="flex-1">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                    placeholder="Ask me anything about diagnosis, treatment, research, or patient care..."
                    className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-600 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 text-neutral-900 dark:text-white"
                    rows={2}
                  />
                  <p className="text-xs text-neutral-500 mt-1 px-1">
                    Press Enter to send, Shift+Enter for new line
                  </p>
                </div>

                <div className="flex gap-2 mb-2">
                  <Button variant="ghost">
                    <Mic size={20} />
                  </Button>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputMessage.trim() || isTyping}
                    leftIcon={<Send size={18} />}
                  >
                    Send
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
