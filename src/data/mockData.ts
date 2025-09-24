import { PersonalityTag, User, Match, Message, AdminStats } from '../types';

export const personalityTags: PersonalityTag[] = [
  // Energy
  { id: '1', name: 'Deep Thinker', category: 'energy', color: 'bg-purple-100 text-purple-800' },
  { id: '2', name: 'Quiet Observer', category: 'energy', color: 'bg-indigo-100 text-indigo-800' },
  { id: '3', name: 'Reflective', category: 'energy', color: 'bg-blue-100 text-blue-800' },
  
  // Thinking
  { id: '4', name: 'Creative Soul', category: 'thinking', color: 'bg-teal-100 text-teal-800' },
  { id: '5', name: 'Analytical Mind', category: 'thinking', color: 'bg-green-100 text-green-800' },
  { id: '6', name: 'Intuitive', category: 'thinking', color: 'bg-emerald-100 text-emerald-800' },
  
  // Communication
  { id: '7', name: 'One-on-One Conversationalist', category: 'communication', color: 'bg-yellow-100 text-yellow-800' },
  { id: '8', name: 'Written Word Lover', category: 'communication', color: 'bg-orange-100 text-orange-800' },
  { id: '9', name: 'Meaningful Connections', category: 'communication', color: 'bg-red-100 text-red-800' },
  
  // Lifestyle
  { id: '10', name: 'Home Body', category: 'lifestyle', color: 'bg-pink-100 text-pink-800' },
  { id: '11', name: 'Nature Lover', category: 'lifestyle', color: 'bg-green-100 text-green-800' },
  { id: '12', name: 'Book Enthusiast', category: 'lifestyle', color: 'bg-violet-100 text-violet-800' },
];

export const interests = [
  'Reading', 'Writing', 'Photography', 'Art', 'Music', 'Cooking', 'Gardening',
  'Meditation', 'Yoga', 'Hiking', 'Board Games', 'Podcasts', 'Movies',
  'Crafting', 'Learning Languages', 'Philosophy', 'Science', 'History'
];

export const journalPrompts = [
  "What's a moment from your childhood that still brings you joy?",
  "Describe your perfect quiet evening at home.",
  "What book or story has deeply influenced your perspective on life?",
  "Share a personal goal you're quietly working towards.",
  "What does meaningful connection look like to you?",
  "Describe a place where you feel most like yourself.",
  "What's something you're passionate about that others might find surprising?",
  "How do you recharge after a long day?",
  "What's a conversation topic that could keep you engaged for hours?",
  "Describe your ideal way to spend a weekend morning."
];

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'emma@example.com',
    name: 'Emma',
    age: 28,
    bio: 'Book lover, weekend hiker, and coffee shop regular. I believe in deep conversations and genuine connections.',
    personalityTags: ['Deep Thinker', 'Creative Soul', 'One-on-One Conversationalist'],
    interests: ['Reading', 'Photography', 'Hiking'],
    anonymityLevel: 'partial',
    location: 'Portland, OR',
    isOnline: true,
    lastActive: new Date(),
    createdAt: new Date('2024-01-15')
  }
];

export const adminStats: AdminStats = {
  totalUsers: 1247,
  activeUsers: 342,
  totalMatches: 89,
  messagesCount: 2156,
  reportedContent: 3
};