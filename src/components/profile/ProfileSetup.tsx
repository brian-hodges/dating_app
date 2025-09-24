import React, { useState } from 'react';
import { Camera, Eye, EyeOff } from 'lucide-react';
import { Button } from '../common/Button';
import { Input } from '../common/Input';
import { Card } from '../common/Card';
import { interests } from '../../data/mockData';
import { User } from '../../types';

interface ProfileSetupProps {
  personalityTags: string[];
  onComplete: (profileData: Partial<User>) => void;
}

export const ProfileSetup: React.FC<ProfileSetupProps> = ({ personalityTags, onComplete }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    bio: '',
    location: '',
    anonymityLevel: 'partial' as 'full' | 'partial' | 'open',
    selectedInterests: [] as string[]
  });

  const anonymityOptions = [
    {
      value: 'full',
      title: 'Full Anonymity',
      description: 'No name or photo until mutual interest'
    },
    {
      value: 'partial',
      title: 'Partial Visibility',
      description: 'First name and blurred photo visible'
    },
    {
      value: 'open',
      title: 'Open Profile',
      description: 'Full name and photo visible'
    }
  ];

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      selectedInterests: prev.selectedInterests.includes(interest)
        ? prev.selectedInterests.filter(i => i !== interest)
        : [...prev.selectedInterests, interest].slice(0, 8)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      name: formData.name,
      age: parseInt(formData.age),
      bio: formData.bio,
      location: formData.location,
      anonymityLevel: formData.anonymityLevel,
      interests: formData.selectedInterests,
      personalityTags
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 p-4">
      <div className="max-w-2xl mx-auto">
        <Card padding="lg" className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Create Your Profile</h2>
          <p className="text-gray-600 mb-8">Let's set up your authentic self</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                label="First Name"
                value={formData.name}
                onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
                placeholder="Enter your first name"
                required
              />
              <Input
                label="Age"
                type="number"
                value={formData.age}
                onChange={(value) => setFormData(prev => ({ ...prev, age: value }))}
                placeholder="Enter your age"
                required
              />
            </div>

            <Input
              label="Bio"
              type="textarea"
              value={formData.bio}
              onChange={(value) => setFormData(prev => ({ ...prev, bio: value }))}
              placeholder="Tell us a bit about yourself..."
              rows={4}
              required
            />

            <Input
              label="Location"
              value={formData.location}
              onChange={(value) => setFormData(prev => ({ ...prev, location: value }))}
              placeholder="City, State"
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Privacy Level
              </label>
              <div className="space-y-3">
                {anonymityOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, anonymityLevel: option.value as any }))}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      formData.anonymityLevel === option.value
                        ? 'border-purple-300 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{option.title}</h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                      {formData.anonymityLevel === option.value ? (
                        <Eye className="w-5 h-5 text-purple-600" />
                      ) : (
                        <EyeOff className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </form>
        </Card>

        <Card padding="lg">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Your Interests
          </h3>
          <p className="text-gray-600 mb-6">Select up to 8 interests that define you</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
            {interests.map((interest) => {
              const isSelected = formData.selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  type="button"
                  onClick={() => toggleInterest(interest)}
                  disabled={!isSelected && formData.selectedInterests.length >= 8}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
                    isSelected
                      ? 'bg-teal-100 text-teal-800 border-2 border-teal-300'
                      : 'bg-gray-100 text-gray-700 border-2 border-gray-200 hover:border-teal-300'
                  }`}
                >
                  {interest}
                </button>
              );
            })}
          </div>

          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">
              {formData.selectedInterests.length}/8 selected
            </p>
            <Button
              onClick={handleSubmit}
              disabled={!formData.name || !formData.age || !formData.bio}
              size="lg"
            >
              Complete Profile
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};