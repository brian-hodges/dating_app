import React, { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { LoginForm } from './components/auth/LoginForm';
import { PersonalityAssessment } from './components/onboarding/PersonalityAssessment';
import { ProfileSetup } from './components/profile/ProfileSetup';
import { SlowMatch } from './components/matching/SlowMatch';
import { MessageCenter } from './components/messaging/MessageCenter';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { Header } from './components/navigation/Header';
import { User } from './types';

type AppView = 'login' | 'assessment' | 'profile-setup' | 'main';
type MainView = 'matching' | 'messages' | 'profile' | 'settings' | 'admin';

function App() {
  const { user, isAuthenticated, isLoading, login, logout, updateUser } = useAuth();
  const [appView, setAppView] = useState<AppView>('login');
  const [mainView, setMainView] = useState<MainView>('matching');
  const [showSignup, setShowSignup] = useState(false);
  const [selectedPersonalityTags, setSelectedPersonalityTags] = useState<string[]>([]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginForm 
        onLogin={(email, password) => {
          login(email, password);
          setAppView('assessment');
        }}
        onSwitchToSignup={() => setShowSignup(!showSignup)}
      />
    );
  }

  // Check if user needs to complete onboarding
  if (appView === 'assessment' || (user && !user.personalityTags?.length)) {
    return (
      <PersonalityAssessment
        onComplete={(tags) => {
          setSelectedPersonalityTags(tags);
          setAppView('profile-setup');
        }}
      />
    );
  }

  if (appView === 'profile-setup' || (user && !user.bio)) {
    return (
      <ProfileSetup
        personalityTags={selectedPersonalityTags}
        onComplete={(profileData) => {
          updateUser(profileData);
          setAppView('main');
        }}
      />
    );
  }

  const renderMainContent = () => {
    switch (mainView) {
      case 'matching':
        return <SlowMatch user={user} />;
      case 'messages':
        return <MessageCenter matchName="Alex" />;
      case 'admin':
        return <AdminDashboard />;
      case 'profile':
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 p-4">
            <div className="max-w-2xl mx-auto pt-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Profile Settings</h2>
                <p className="text-gray-600">Manage your profile and preferences</p>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-teal-50 p-4">
            <div className="max-w-2xl mx-auto pt-8">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Settings</h2>
                <p className="text-gray-600">Configure your app preferences</p>
              </div>
            </div>
          </div>
        );
      default:
        return <SlowMatch user={user} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        user={user!}
        currentView={mainView}
        onViewChange={setMainView}
        onLogout={() => {
          logout();
          setAppView('login');
        }}
      />
      {renderMainContent()}
    </div>
  );
}

export default App;