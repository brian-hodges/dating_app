export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  bio: string;
  profileImage?: string;
  personalityTags: string[];
  interests: string[];
  anonymityLevel: 'full' | 'partial' | 'open';
  location: string;
  isOnline: boolean;
  lastActive: Date;
  createdAt: Date;
}

export interface Match {
  id: string;
  users: string[];
  stage: 'journaling' | 'partial_reveal' | 'full_reveal' | 'matched';
  journalPrompts: JournalPrompt[];
  revealedInfo: RevealedInfo[];
  matchScore: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface JournalPrompt {
  id: string;
  prompt: string;
  responses: { [userId: string]: string };
  isCompleted: boolean;
}

export interface RevealedInfo {
  userId: string;
  infoType: 'name' | 'photo' | 'interests' | 'location';
  revealedAt: Date;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  content: string;
  type: 'text' | 'voice';
  audioUrl?: string;
  timestamp: Date;
  isRead: boolean;
}

export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalMatches: number;
  messagesCount: number;
  reportedContent: number;
}

export interface PersonalityTag {
  id: string;
  name: string;
  category: 'energy' | 'thinking' | 'communication' | 'lifestyle';
  color: string;
}