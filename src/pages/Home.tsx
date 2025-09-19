import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, TrendingUp, Target, ArrowRight, Zap, Shield, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import heroBackground from '../../hero-background.jpg';

const Home: React.FC = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Analysis',
      description: 'Advanced algorithms analyze your skills and experience to provide personalized insights.'
    },
    {
      icon: Shield,
      title: 'Future-Proof Career',
      description: 'Stay ahead of industry trends with predictive career guidance and emerging skill recommendations.'
    },
    {
      icon: Users,
      title: 'Expert Recommendations',
      description: 'Get curated learning paths and project ideas from industry professionals and career experts.'
    }
  ];

  const quickActions = [
    {
      title: 'Analyze Your Skills',
      description: 'Upload your resume or describe your experience to get a comprehensive skills analysis.',
      path: user ? '/dashboard' : '/skill-dna',
      icon: Brain,
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      title: 'Explore Career Trends',
      description: 'Discover emerging opportunities and future-proof skills in your field.',
      path: '/futurescape',
      icon: TrendingUp,
      color: 'bg-indigo-600 hover:bg-indigo-700'
    },
    {
      title: 'Start Learning',
      description: 'Get personalized learning recommendations and project ideas to advance your career.',
      path: '/learning-sprints',
      icon: Target,
      color: 'bg-emerald-600 hover:bg-emerald-700'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with background */}
      <section className="relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBackground})` }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"
          aria-hidden="true"
        />


        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-2 mb-6">
              <div className="p-3 bg-blue-600 rounded-xl">
                <Zap className="h-8 w-8 text-white" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Your Personalized
              <span className="block text-blue-400">Career & Skills Advisor</span>
            </h1>

            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Unlock your potential with AI-powered career insights. Analyze your skills, discover future opportunities,
              and get personalized learning recommendations to accelerate your professional growth.
            </p>


            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to={user ? "/dashboard" : "/register"}
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                {user ? "Go to Dashboard" : "Get Started"}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                to="/futurescape"
                className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Explore Trends
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="bg-gray-50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Choose Your Path
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.path}
                className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`p-3 rounded-lg ${action.color} transition-colors duration-200`}>
                    <action.icon className="h-6 w-6 text-white" />
                  </div>
                  <ArrowRight className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors duration-200" />
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {action.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
