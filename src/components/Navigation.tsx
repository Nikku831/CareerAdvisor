import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Brain, TrendingUp, Target, Home, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const Navigation: React.FC = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const hideNavOn = ['/', '/login', '/register', '/auth'];
  if (hideNavOn.includes(location.pathname)) return null;

  const navItems = [
    { path: '/home', label: 'Home', icon: Home },
    ...(user ? [{ path: '/dashboard', label: 'Dashboard', icon: User }] : []),
    { path: '/skill-dna', label: 'Skill DNA', icon: Brain },
    { path: '/futurescape', label: 'FutureScape', icon: TrendingUp },
    { path: '/learning-sprints', label: 'Learning Sprints', icon: Target },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <nav className="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Brain className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Career Advisor</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  location.pathname === path
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
            
            {user ? (
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg shadow-sm hover:bg-red-700 transition-all duration-200 hover:shadow-md"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>

              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile navigation */}
          <div className="md:hidden flex items-center space-x-1">
            {navItems.map(({ path, icon: Icon, label }) => (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center p-2 rounded-md transition-colors duration-200 ${
                  location.pathname === path
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600'
                }`}
                title={label}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs mt-1">{label.split(' ')[0]}</span>
              </Link>
            ))}
            
            {user && (
              <button
                onClick={handleLogout}
                className="group flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
              >
                <LogOut className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                <span className="transition-colors duration-300 group-hover:text-red-100">Logout</span>
              </button>

            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
