import React, { useState } from 'react';
import { Send, Mic, Pause, Play, MessageCircle, Clock } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Input } from '../common/Input';

interface Message {
  id: string;
  sender: 'user' | 'match';
  content: string;
  type: 'text' | 'voice';
  timestamp: Date;
  duration?: number;
}

interface MessageCenterProps {
  matchName: string;
}

export const MessageCenter: React.FC<MessageCenterProps> = ({ matchName }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'match',
      content: "I loved reading your response about morning walks. There's something so peaceful about those quiet moments before the world gets busy.",
      type: 'text',
      timestamp: new Date('2024-01-15T09:30:00')
    },
    {
      id: '2',
      sender: 'user',
      content: "Thank you! I felt like we really connected on that prompt. I'm curious about your favorite books - you mentioned being a reader?",
      type: 'text',
      timestamp: new Date('2024-01-15T10:15:00')
    },
    {
      id: '3',
      sender: 'match',
      content: "Voice message about favorite books",
      type: 'voice',
      timestamp: new Date('2024-01-15T10:45:00'),
      duration: 45
    }
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'user',
        content: message,
        type: 'text',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, newMessage]);
      setMessage('');
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (isRecording) {
      // Simulate voice message creation
      const voiceMessage: Message = {
        id: Date.now().toString(),
        sender: 'user',
        content: 'Voice message',
        type: 'voice',
        timestamp: new Date(),
        duration: 30
      };
      setMessages(prev => [...prev, voiceMessage]);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="max-w-4xl mx-auto flex items-center space-x-4">
          <div className="w-12 h-12 bg-purple-200 rounded-full flex items-center justify-center">
            <span className="text-lg font-bold text-purple-800">{matchName[0]}</span>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{matchName}</h2>
            <p className="text-sm text-gray-500 flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              Typically replies within a few hours
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="max-w-4xl mx-auto p-4">
        <div className="space-y-4 mb-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md ${
                msg.sender === 'user' ? 'bg-purple-600 text-white' : 'bg-white text-gray-900'
              } rounded-2xl px-4 py-3 shadow-sm`}>
                {msg.type === 'text' ? (
                  <p>{msg.content}</p>
                ) : (
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      icon={Play}
                      className={msg.sender === 'user' ? 'text-white hover:bg-purple-700' : ''}
                    />
                    <div className="flex-1">
                      <div className="h-2 bg-gray-300 rounded-full">
                        <div className="h-2 bg-purple-500 rounded-full w-1/3"></div>
                      </div>
                      <p className="text-xs mt-1">{msg.duration}s</p>
                    </div>
                  </div>
                )}
                <p className={`text-xs mt-2 ${
                  msg.sender === 'user' ? 'text-purple-100' : 'text-gray-500'
                }`}>
                  {formatTime(msg.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <Card padding="md" className="sticky bottom-4">
          <div className="flex items-end space-x-3">
            <div className="flex-1">
              <Input
                value={message}
                onChange={setMessage}
                placeholder="Type your message..."
                className="rounded-full"
              />
            </div>
            
            <Button
              onClick={toggleRecording}
              variant={isRecording ? 'secondary' : 'outline'}
              size="md"
              icon={isRecording ? Pause : Mic}
              className="rounded-full"
            >
              {isRecording ? 'Stop' : 'Voice'}
            </Button>
            
            <Button
              onClick={sendMessage}
              disabled={!message.trim()}
              size="md"
              icon={Send}
              className="rounded-full"
            >
              Send
            </Button>
          </div>
          
          {isRecording && (
            <div className="mt-3 text-center">
              <div className="inline-flex items-center space-x-2 text-teal-600">
                <div className="w-2 h-2 bg-teal-600 rounded-full animate-pulse"></div>
                <span className="text-sm">Recording voice message...</span>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};