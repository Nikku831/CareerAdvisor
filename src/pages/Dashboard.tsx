import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import {
  User,
  Brain,
  TrendingUp,
  Calendar,
  Award,
  Clock,
  BarChart3
} from 'lucide-react';
import SkillsChart from '../components/SkillsChart';
import ExperienceTimeline from '../components/ExperienceTimeline';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();


  const stats = [
    {
      title: 'Skills Analyzed',
      value: user?.profile?.skillsAnalysis ? '15' : '0',
      icon: Brain,
      color: 'bg-blue-500'
    },
    {
      title: 'Learning Hours',
      value: '42',
      icon: Clock,
      color: 'bg-emerald-500'
    },
    {
      title: 'Certificates',
      value: '3',
      icon: Award,
      color: 'bg-purple-500'
    },
    {
      title: 'Projects',
      value: '8',
      icon: BarChart3,
      color: 'bg-orange-500'
    }
  ];

  const recentActivity = [
    {
      action: 'Completed React Advanced Patterns course',
      date: '2 days ago',
      type: 'learning'
    },
    {
      action: 'Updated skills profile',
      date: '1 week ago',
      type: 'profile'
    },
    {
      action: 'Uploaded new resume',
      date: '2 weeks ago',
      type: 'document'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-blue-600 rounded-xl">
              <User className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Welcome, {user?.name}!
              </h1>
              <p className="text-gray-600">
                Here's your career development overview
              </p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Skills Visualization */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Skills Overview</h2>
                <button onClick={() => navigate('/skill-dna')} className="text-blue-600 hover:text-blue-700 font-medium">
                  View Details
                </button>
              </div>
              {user?.profile?.experience?.skillLevels ? (
                <SkillsChart data={user.profile.experience.skillLevels} />
              ) : (
                <div className="text-center py-12">
                  <Brain className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No skills data available</p>
                  <button onClick={() => navigate('/skill-dna')} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Analyze Skills
                  </button>
                </div>
              )}
            </div>

            {/* Experience Timeline */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Career Timeline</h2>
              <ExperienceTimeline />
            </div>

          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Profile Summary */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Summary</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Current Role</p>
                  <p className="font-medium text-gray-900">
                    {user?.profile?.experience?.currentRole || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Industry</p>
                  <p className="font-medium text-gray-900">
                    {user?.profile?.experience?.industry || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Experience</p>
                  <p className="font-medium text-gray-900">
                    {user?.profile?.experience?.yearsOfExperience || 0} years
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Member Since</p>
                  <p className="font-medium text-gray-900">
                    {new Date(user?.createdAt || '').toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Brain className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-900">Analyze Skills</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                  <span className="text-gray-900">View Trends</span>
                </button>
                <button className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-colors">
                  <Calendar className="h-5 w-5 text-purple-600" />
                  <span className="text-gray-900">Schedule Learning</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
