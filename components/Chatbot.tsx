'use client'

import React, { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Calendar, 
  Phone, 
  Clock, 
  MapPin,
  Minimize2,
  Maximize2,
  AlertCircle,
  CheckCircle
} from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick-reply' | 'appointment' | 'emergency';
  quickReplies?: string[];
  appointmentData?: any;
}

interface ChatbotProps {
  doctors?: any[];
  appointmentTypes?: any[];
  onBookAppointment?: () => void;
}

const HEALTHCARE_RESPONSES = {
  greeting: [
    "Hello! I'm HealthBot, your virtual healthcare assistant. How can I help you today?",
    "Hi there! I'm here to help with your healthcare questions and appointment needs. What can I assist you with?",
    "Welcome! I'm HealthBot, ready to help with medical questions, appointments, and general health information. How may I assist you?"
  ],
  
  appointments: {
    booking: "I can help you book an appointment! Our available services include General Consultations, Cardiac Consultations, and Mental Health sessions. Would you like me to open the booking form for you?",
    availability: "We have appointments available with our experienced doctors. Dr. Sarah Johnson (General Practice), Dr. Michael Chen (Cardiology), and Dr. Emily Rodriguez (Mental Health). Shall I help you book one?",
    cancel: "To cancel or reschedule an appointment, please call us at +44 20 7946 0958 or use our patient portal. Our team will be happy to help you.",
    preparation: "For your appointment, please bring: valid ID, insurance card (if applicable), current medication list, and any relevant medical records. Arrive 15 minutes early."
  },
  
  services: {
    general: "We offer comprehensive healthcare services including General Practice consultations, Cardiology specialist care, Mental Health support, preventive care, and routine health screenings.",
    pricing: "Our consultation fees vary by service: General Consultation (£85), Cardiac Consultation (£150), Mental Health Consultation (£120). Video consultations are available for all services.",
    duration: "Appointment durations vary: General Practice (30 mins), Cardiology (45 mins), Mental Health (60 mins), Follow-ups (20 mins)."
  },
  
  emergency: {
    urgent: "⚠️ If this is a medical emergency, please call 999 immediately or go to your nearest A&E department. For urgent but non-emergency care, call NHS 111.",
    outOfHours: "For out-of-hours medical care, please call NHS 111 or visit your nearest urgent care center. In emergencies, always call 999."
  },
  
  contact: {
    phone: "You can reach us at +44 20 7946 0958 during business hours (Mon-Fri 8AM-6PM). For emergencies, call 999.",
    location: "We're located at 123 Healthcare Street, London, SW1A 1AA. We're easily accessible by public transport.",
    hours: "Our opening hours are: Monday-Friday 8:00 AM - 6:00 PM, Saturday 9:00 AM - 2:00 PM, Sunday Closed."
  },
  
  symptoms: {
    disclaimer: "I can provide general health information, but I cannot diagnose medical conditions. For proper medical advice, please consult with one of our qualified doctors.",
    common: "For common symptoms like headaches, cold, or minor injuries, we recommend booking a General Practice consultation. For chest pain or heart-related symptoms, consider our Cardiac consultation."
  },
  
  fallback: [
    "I'm not sure about that specific question. Would you like me to connect you with our reception team, or perhaps you'd like to book an appointment with one of our doctors?",
    "I might not have the exact answer to that. Our medical professionals would be better equipped to help you. Shall I help you book an appointment?",
    "That's a great question that one of our doctors could answer properly. Would you like to schedule a consultation?"
  ]
};

const QUICK_REPLIES = {
  initial: [
    "Book Appointment",
    "Our Services", 
    "Opening Hours",
    "Contact Info",
    "Emergency Help"
  ],
  
  appointment: [
    "General Consultation",
    "Specialist Care",
    "Video Consultation",
    "Cancel/Reschedule"
  ],
  
  services: [
    "General Practice",
    "Cardiology",
    "Mental Health",
    "Pricing Info"
  ]
};

export function Chatbot({ doctors = [], appointmentTypes = [], onBookAppointment }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message
  useEffect(() => {
    const welcomeMessage: Message = {
      id: '1',
      text: HEALTHCARE_RESPONSES.greeting[0],
      sender: 'bot',
      timestamp: new Date(),
      type: 'quick-reply',
      quickReplies: QUICK_REPLIES.initial
    };
    setMessages([welcomeMessage]);
  }, []);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Update unread count
  useEffect(() => {
    if (!isOpen) {
      const botMessages = messages.filter(m => m.sender === 'bot').length;
      setUnreadCount(Math.max(0, botMessages - 1)); // Subtract initial welcome message
    } else {
      setUnreadCount(0);
    }
  }, [messages, isOpen]);

  const generateBotResponse = (userMessage: string): Message => {
    const message = userMessage.toLowerCase();
    let response = '';
    let quickReplies: string[] = [];
    let type: Message['type'] = 'text';

    // Emergency keywords
    if (message.includes('emergency') || message.includes('urgent') || message.includes('chest pain') || message.includes('heart attack')) {
      response = HEALTHCARE_RESPONSES.emergency.urgent;
      type = 'emergency';
    }
    // Appointment related
    else if (message.includes('book') || message.includes('appointment') || message.includes('schedule')) {
      response = HEALTHCARE_RESPONSES.appointments.booking;
      quickReplies = QUICK_REPLIES.appointment;
      type = 'quick-reply';
    }
    // Services
    else if (message.includes('service') || message.includes('consultation') || message.includes('doctor')) {
      response = HEALTHCARE_RESPONSES.services.general;
      quickReplies = QUICK_REPLIES.services;
      type = 'quick-reply';
    }
    // Pricing
    else if (message.includes('price') || message.includes('cost') || message.includes('fee') || message.includes('£')) {
      response = HEALTHCARE_RESPONSES.services.pricing;
    }
    // Contact information
    else if (message.includes('contact') || message.includes('phone') || message.includes('call')) {
      response = HEALTHCARE_RESPONSES.contact.phone;
    }
    // Opening hours
    else if (message.includes('hour') || message.includes('open') || message.includes('time')) {
      response = HEALTHCARE_RESPONSES.contact.hours;
    }
    // Location
    else if (message.includes('location') || message.includes('address') || message.includes('where')) {
      response = HEALTHCARE_RESPONSES.contact.location;
    }
    // Symptoms
    else if (message.includes('symptom') || message.includes('pain') || message.includes('sick') || message.includes('ill')) {
      response = HEALTHCARE_RESPONSES.symptoms.disclaimer + " " + HEALTHCARE_RESPONSES.symptoms.common;
    }
    // Greeting
    else if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      response = HEALTHCARE_RESPONSES.greeting[Math.floor(Math.random() * HEALTHCARE_RESPONSES.greeting.length)];
      quickReplies = QUICK_REPLIES.initial;
      type = 'quick-reply';
    }
    // Specific services
    else if (message.includes('general practice') || message.includes('gp')) {
      response = "Our General Practice service offers comprehensive primary healthcare. Consultations are £85 for 30 minutes with Dr. Sarah Johnson. Would you like to book an appointment?";
    }
    else if (message.includes('cardiology') || message.includes('heart')) {
      response = "Our Cardiology service specializes in heart health. Consultations are £150 for 45 minutes with Dr. Michael Chen. Shall I help you book a consultation?";
    }
    else if (message.includes('mental health') || message.includes('therapy') || message.includes('psychology')) {
      response = "Our Mental Health service provides professional support and therapy. Sessions are £120 for 60 minutes with Dr. Emily Rodriguez. Would you like to schedule a session?";
    }
    // Fallback
    else {
      response = HEALTHCARE_RESPONSES.fallback[Math.floor(Math.random() * HEALTHCARE_RESPONSES.fallback.length)];
      quickReplies = ["Book Appointment", "Speak to Reception", "Our Services"];
      type = 'quick-reply';
    }

    return {
      id: Date.now().toString(),
      text: response,
      sender: 'bot',
      timestamp: new Date(),
      type,
      quickReplies: quickReplies.length > 0 ? quickReplies : undefined
    };
  };

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || inputValue.trim();
    if (!text) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleBookAppointment = () => {
    if (onBookAppointment) {
      onBookAppointment();
      setIsOpen(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (message: Message) => {
    const isBot = message.sender === 'bot';
    
    return (
      <div key={message.id} className={`flex ${isBot ? 'justify-start' : 'justify-end'} mb-4 chat-message-enter`}>
        <div className={`flex items-start max-w-[80%] ${isBot ? 'flex-row' : 'flex-row-reverse'}`}>
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
            isBot ? 'bg-primary text-primary-foreground mr-2' : 'bg-blue-500 text-white ml-2'
          }`}>
            {isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
          </div>
          
          <div className={`rounded-lg p-3 ${
            isBot 
              ? 'bg-gray-100 text-gray-900' 
              : 'bg-blue-500 text-white'
          } ${message.type === 'emergency' ? 'border-2 border-red-500 bg-red-50 text-red-900' : ''}`}>
            {message.type === 'emergency' && (
              <div className="flex items-center mb-2">
                <AlertCircle className="w-4 h-4 mr-2 text-red-500" />
                <span className="font-semibold text-red-700">Emergency Information</span>
              </div>
            )}
            
            <p className="text-sm leading-relaxed">{message.text}</p>
            
            {message.quickReplies && message.quickReplies.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {message.quickReplies.map((reply, index) => (
                  <Button
                    key={index}
                    size="sm"
                    variant="outline"
                    onClick={() => handleQuickReply(reply)}
                    className="text-xs h-7"
                  >
                    {reply}
                  </Button>
                ))}
              </div>
            )}
            
            <div className="text-xs mt-2 opacity-60">
              {formatTime(message.timestamp)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Chat Widget */}
      {isOpen && (
        <div className={`fixed bottom-20 right-4 z-50 bg-white rounded-lg shadow-2xl border transition-all duration-300 ${
          isMinimized ? 'w-80 h-12' : 'w-96 h-[500px]'
        }`}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-primary text-primary-foreground rounded-t-lg">
            <CardTitle className="text-sm font-medium flex items-center">
              <Bot className="w-4 h-4 mr-2" />
              HealthBot - Healthcare Assistant
            </CardTitle>
            <div className="flex items-center space-x-1">
              <Button
                size="sm"
                variant="ghost"
                onClick={toggleMinimize}
                className="h-6 w-6 p-0 hover:bg-primary-foreground/20 text-primary-foreground"
              >
                {isMinimized ? <Maximize2 className="w-3 h-3" /> : <Minimize2 className="w-3 h-3" />}
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setIsOpen(false)}
                className="h-6 w-6 p-0 hover:bg-primary-foreground/20 text-primary-foreground"
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          </CardHeader>
          
          {!isMinimized && (
            <>
              <CardContent className="p-0 h-[380px] flex flex-col">
                <ScrollArea className="flex-1 p-4">
                  {messages.map(renderMessage)}
                  
                  {isTyping && (
                    <div className="flex justify-start mb-4">
                      <div className="flex items-start">
                        <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center mr-2">
                          <Bot className="w-4 h-4" />
                        </div>
                        <div className="bg-gray-100 rounded-lg p-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </ScrollArea>
                
                {/* Quick Action Buttons */}
                <div className="p-3 border-t bg-gray-50">
                  <div className="flex gap-2 mb-3">
                    <Button
                      size="sm"
                      onClick={handleBookAppointment}
                      className="flex-1 h-8 text-xs"
                    >
                      <Calendar className="w-3 h-3 mr-1" />
                      Book Now
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleQuickReply("Contact Info")}
                      className="flex-1 h-8 text-xs"
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call Us
                    </Button>
                  </div>
                  
                  {/* Input */}
                  <div className="flex gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="Type your message..."
                      onKeyPress={handleKeyPress}
                      className="flex-1 h-8 text-xs"
                      disabled={isTyping}
                    />
                    <Button
                      size="sm"
                      onClick={() => handleSendMessage()}
                      disabled={!inputValue.trim() || isTyping}
                      className="h-8 px-3"
                    >
                      <Send className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </>
          )}
        </div>
      )}

      {/* Chat Trigger Button */}
      <Button
        onClick={toggleChat}
        className="fixed bottom-4 right-4 z-50 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground chatbot-float"
        size="lg"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <div className="relative">
            <MessageCircle className="w-6 h-6" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                {unreadCount > 9 ? '9+' : unreadCount}
              </Badge>
            )}
          </div>
        )}
      </Button>

      {/* Status Indicator */}
      {isOpen && (
        <div className="fixed bottom-[540px] right-4 z-40 bg-green-500 text-white px-3 py-1 rounded-full text-xs flex items-center animate-slide-in-up">
          <CheckCircle className="w-3 h-3 mr-1" />
          Online - Ready to Help
        </div>
      )}
    </>
  );
}