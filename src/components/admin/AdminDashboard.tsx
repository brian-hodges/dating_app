import React, { useState } from 'react';
import { 
  Users, 
  Heart, 
  MessageSquare, 
  AlertTriangle, 
  TrendingUp,
  Eye,
  Shield,
  Settings,
  BarChart3
} from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { adminStats } from '../../data/mockData';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'moderation' | 'analytics'>('overview');

  const stats = [
    {
      title: 'Total Users',
      value: adminStats.totalUsers.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      title: 'Active Users',
      value: adminStats.activeUsers.toLocaleString(),
      icon: TrendingUp,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      title: 'Total Matches',
      value: adminStats.totalMatches.toLocaleString(),
      icon: Heart,
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      title: 'Messages Sent',
      value: adminStats.messagesCount.toLocaleString(),
      icon: MessageSquare,
      color: 'text-teal-600',
      bg: 'bg-teal-50'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'moderation', label: 'Moderation', icon: Shield },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp }
  ];

  const renderOverview = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} padding="md" hover>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card padding="lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New user registration', user: 'Emma Thompson', time: '2 minutes ago' },
              { action: 'Match created', user: 'Alex Chen & Sarah Wilson', time: '15 minutes ago' },
              { action: 'Profile reported', user: 'User ID: 1247', time: '1 hour ago' },
              { action: 'Message flagged', user: 'Conversation ID: 892', time: '2 hours ago' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.user}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card padding="lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Content Moderation</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-medium text-red-900">Pending Reports</p>
                  <p className="text-sm text-red-700">3 items need review</p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Review
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-2xl font-bold text-green-600">98.5%</p>
                <p className="text-sm text-green-700">Clean Content</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-2xl font-bold text-blue-600">24h</p>
                <p className="text-sm text-blue-700">Avg Response</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
        <Button icon={Eye}>
          View All Users
        </Button>
      </div>
      
      <Card padding="lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-medium text-gray-900">User</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Joined</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Matches</th>
                <th className="text-left py-3 px-4 font-medium text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'Emma Thompson', email: 'emma@example.com', status: 'Active', joined: '2024-01-15', matches: 3 },
                { name: 'Alex Chen', email: 'alex@example.com', status: 'Active', joined: '2024-01-10', matches: 5 },
                { name: 'Sarah Wilson', email: 'sarah@example.com', status: 'Inactive', joined: '2024-01-08', matches: 1 }
              ].map((user, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                      user.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-gray-600">{user.joined}</td>
                  <td className="py-4 px-4 text-gray-600">{user.matches}</td>
                  <td className="py-4 px-4">
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderModeration = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Content Moderation</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card padding="md">
          <div className="text-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">3</p>
            <p className="text-sm text-gray-600">Pending Reports</p>
          </div>
        </Card>
        
        <Card padding="md">
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Eye className="w-6 h-6 text-yellow-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-sm text-gray-600">Under Review</p>
          </div>
        </Card>
        
        <Card padding="md">
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Shield className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">456</p>
            <p className="text-sm text-gray-600">Resolved</p>
          </div>
        </Card>
      </div>

      <Card padding="lg">
        <h4 className="text-md font-semibold text-gray-900 mb-4">Recent Reports</h4>
        <div className="space-y-4">
          {[
            { type: 'Profile', reason: 'Inappropriate photo', user: 'User ID: 1247', time: '1 hour ago', status: 'Pending' },
            { type: 'Message', reason: 'Spam content', user: 'Conversation ID: 892', time: '2 hours ago', status: 'Under Review' },
            { type: 'Profile', reason: 'Fake information', user: 'User ID: 1156', time: '4 hours ago', status: 'Resolved' }
          ].map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">{report.type} - {report.reason}</p>
                <p className="text-sm text-gray-600">{report.user} • {report.time}</p>
              </div>
              <div className="flex items-center space-x-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  report.status === 'Pending' 
                    ? 'bg-red-100 text-red-800'
                    : report.status === 'Under Review'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {report.status}
                </span>
                <Button variant="ghost" size="sm">
                  Review
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600">Manage your introvert dating platform</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex space-x-1 mb-6 bg-white rounded-lg p-1 shadow-sm">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-purple-100 text-purple-700'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'moderation' && renderModeration()}
        {activeTab === 'analytics' && renderOverview()}
      </div>
    </div>
  );
};