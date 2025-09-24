import React, { useState } from 'react';
import { Heart, MessageCircle, Clock, Sparkles } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { Input } from '../common/Input';
import { journalPrompts } from '../../data/mockData';

interface SlowMatchProps {
  user: any;
}

export const SlowMatch: React.FC<SlowMatchProps> = ({ user }) => {
  const [currentStage, setCurrentStage] = useState<'waiting' | 'journaling' | 'reveal' | 'matched'>('journaling');
  const [journalResponse, setJournalResponse] = useState('');
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);

  const currentPrompt = journalPrompts[currentPromptIndex];

  const handleJournalSubmit = () => {
    if (currentPromptIndex < journalPrompts.length - 1) {
      setCurrentPromptIndex(prev => prev + 1);
      setJournalResponse('');
    } else {
      setCurrentStage('reveal');
    }
  };

  const renderJournalingStage = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-4">
          <MessageCircle className="w-8 h-8 text-purple-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Journaling Phase</h2>
        <p className="text-gray-600">
          Question {currentPromptIndex + 1} of {journalPrompts.length}
        </p>
      </div>

      <Card padding="lg" className="bg-gradient-to-r from-purple-50 to-teal-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {currentPrompt}
        </h3>
        
        <Input
          type="textarea"
          value={journalResponse}
          onChange={setJournalResponse}
          placeholder="Share your thoughts..."
          rows={6}
          className="mb-4"
        />

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Take your time - thoughtful responses lead to better connections
          </p>
          <Button
            onClick={handleJournalSubmit}
            disabled={journalResponse.trim().length < 20}
            size="lg"
          >
            {currentPromptIndex < journalPrompts.length - 1 ? 'Next Question' : 'Complete Journaling'}
          </Button>
        </div>
      </Card>
    </div>
  );

  const renderRevealStage = () => (
    <div className="space-y-6">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
          <Sparkles className="w-8 h-8 text-teal-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Gradual Reveal</h2>
        <p className="text-gray-600">Your connection is growing stronger</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card padding="lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Your Match's Response
          </h3>
          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <p className="text-gray-700 italic">
              "I find peace in early morning walks when the world is still quiet. There's something magical about watching a city slowly wake up while I have these moments of solitude..."
            </p>
          </div>
          <div className="text-sm text-gray-500">
            <Clock className="w-4 h-4 inline mr-1" />
            Submitted 2 hours ago
          </div>
        </Card>

        <Card padding="lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Information Revealed
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-gray-700">First Name</span>
              <span className="font-medium text-green-800">Alex</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-gray-700">Location</span>
              <span className="font-medium text-blue-800">Portland, OR</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
              <span className="text-gray-700">Profile Photo</span>
              <span className="text-gray-500">Unlocks next</span>
            </div>
          </div>
        </Card>
      </div>

      <div className="text-center">
        <Button
          onClick={() => setCurrentStage('matched')}
          size="lg"
          icon={Heart}
        >
          Continue Connection
        </Button>
      </div>
    </div>
  );

  const renderMatchedStage = () => (
    <div className="text-center space-y-6">
      <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-100 to-teal-100 rounded-full mb-4">
        <Heart className="w-10 h-10 text-purple-600" />
      </div>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">It's a Match!</h2>
      <p className="text-gray-600 max-w-md mx-auto">
        You and Alex have formed a meaningful connection. You can now message each other directly.
      </p>
      
      <Card padding="lg" className="bg-gradient-to-r from-purple-50 to-teal-50 max-w-md mx-auto">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-purple-200 rounded-full flex items-center justify-center">
            <span className="text-xl font-bold text-purple-800">A</span>
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-gray-900">Alex</h3>
            <p className="text-sm text-gray-600">Book lover • Nature enthusiast</p>
            <p className="text-sm text-gray-500">Portland, OR</p>
          </div>
        </div>
      </Card>

      <Button size="lg" icon={MessageCircle}>
        Start Conversation
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 p-4">
      <div className="max-w-4xl mx-auto pt-8">
        {currentStage === 'journaling' && renderJournalingStage()}
        {currentStage === 'reveal' && renderRevealStage()}
        {currentStage === 'matched' && renderMatchedStage()}
      </div>
    </div>
  );
};