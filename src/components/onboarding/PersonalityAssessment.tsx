import React, { useState } from 'react';
import { ChevronRight, Check } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { personalityTags } from '../../data/mockData';
import { PersonalityTag } from '../../types';

interface PersonalityAssessmentProps {
  onComplete: (selectedTags: string[]) => void;
}

export const PersonalityAssessment: React.FC<PersonalityAssessmentProps> = ({ onComplete }) => {
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [currentCategory, setCurrentCategory] = useState<'energy' | 'thinking' | 'communication' | 'lifestyle'>('energy');

  const categories = {
    energy: { title: 'How do you recharge?', description: 'Tell us about your energy style' },
    thinking: { title: 'How do you process?', description: 'Your thinking preferences' },
    communication: { title: 'How do you connect?', description: 'Your communication style' },
    lifestyle: { title: 'How do you live?', description: 'Your lifestyle preferences' }
  };

  const categoryOrder: Array<keyof typeof categories> = ['energy', 'thinking', 'communication', 'lifestyle'];
  const currentCategoryTags = personalityTags.filter(tag => tag.category === currentCategory);
  const currentIndex = categoryOrder.indexOf(currentCategory);

  const toggleTag = (tagName: string) => {
    setSelectedTags(prev => 
      prev.includes(tagName)
        ? prev.filter(t => t !== tagName)
        : [...prev, tagName]
    );
  };

  const handleNext = () => {
    if (currentIndex < categoryOrder.length - 1) {
      setCurrentCategory(categoryOrder[currentIndex + 1]);
    } else {
      onComplete(selectedTags);
    }
  };

  const isLastCategory = currentIndex === categoryOrder.length - 1;
  const canProceed = selectedTags.some(tag => 
    personalityTags.find(t => t.name === tag)?.category === currentCategory
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl" padding="lg">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <div className="text-sm text-gray-500">
              Step {currentIndex + 1} of {categoryOrder.length}
            </div>
            <div className="flex space-x-2">
              {categoryOrder.map((_, index) => (
                <div
                  key={index}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index <= currentIndex ? 'bg-purple-500' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>
          
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {categories[currentCategory].title}
          </h2>
          <p className="text-gray-600 text-lg">
            {categories[currentCategory].description}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {currentCategoryTags.map((tag) => {
            const isSelected = selectedTags.includes(tag.name);
            return (
              <button
                key={tag.id}
                onClick={() => toggleTag(tag.name)}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 hover:shadow-md ${
                  isSelected
                    ? 'border-purple-300 bg-purple-50 shadow-sm'
                    : 'border-gray-200 hover:border-purple-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${tag.color} mb-2`}>
                      {tag.name}
                    </span>
                  </div>
                  {isSelected && (
                    <Check className="w-5 h-5 text-purple-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500">
            Select all that resonate with you
          </p>
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            icon={isLastCategory ? undefined : ChevronRight}
            iconPosition="right"
            size="lg"
          >
            {isLastCategory ? 'Complete Assessment' : 'Next'}
          </Button>
        </div>
      </Card>
    </div>
  );
};