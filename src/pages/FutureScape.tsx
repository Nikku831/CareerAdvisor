import React, { useState } from 'react';
import { TrendingUp, Zap, AlertTriangle, Briefcase, ChevronDown } from 'lucide-react';
import { careerFields } from '../data/dummyData';

const FutureScape: React.FC = () => {
  const [selectedField, setSelectedField] = useState<string>('ai-ml');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const currentField = careerFields[selectedField as keyof typeof careerFields];
  
  const fieldOptions = [
    { value: 'ai-ml', label: 'AI & Machine Learning' },
    { value: 'web-dev', label: 'Web Development' },
    { value: 'data-science', label: 'Data Science' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-indigo-600 rounded-xl">
              <TrendingUp className="h-10 w-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            FutureScape Career Horizon
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore emerging opportunities, future-ready skills, and industry trends to stay ahead in your career.
          </p>
        </div>

        {/* Field Selection */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Select Your Career Field
          </h2>
          
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full md:w-auto flex items-center justify-between px-6 py-3 bg-white border border-gray-300 rounded-lg hover:border-gray-400 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
            >
              <span className="text-gray-900 font-medium">
                {fieldOptions.find(option => option.value === selectedField)?.label}
              </span>
              <ChevronDown className={`ml-3 h-5 w-5 text-gray-400 transform transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute z-10 mt-2 w-full md:w-80 bg-white border border-gray-200 rounded-lg shadow-lg">
                {fieldOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      setSelectedField(option.value);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full text-left px-6 py-3 hover:bg-gray-50 transition-colors duration-200 ${
                      selectedField === option.value ? 'bg-indigo-50 text-indigo-600' : 'text-gray-900'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Emerging Skills */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-emerald-100 rounded-lg">
                <Zap className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Emerging Skills</h3>
            </div>
            
            <div className="space-y-4">
              {currentField.emergingSkills.map((skill, index) => (
                <div
                  key={index}
                  className="p-4 bg-emerald-50 rounded-lg border border-emerald-200"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full mt-2" />
                    <span className="text-emerald-900 font-medium leading-relaxed">
                      {skill}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-emerald-100 rounded-lg">
              <p className="text-sm text-emerald-800">
                💡 These skills are gaining rapid traction in the {currentField.name} field
              </p>
            </div>
          </div>

          {/* Future Roles */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Briefcase className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Future Roles</h3>
            </div>
            
            <div className="space-y-6">
              {currentField.futureRoles.map((role, index) => (
                <div
                  key={index}
                  className="p-5 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <h4 className="text-lg font-semibold text-blue-900 mb-2">
                    {role.title}
                  </h4>
                  <p className="text-blue-800 text-sm leading-relaxed">
                    {role.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-blue-100 rounded-lg">
              <p className="text-sm text-blue-800">
                🚀 These roles represent the next wave of career opportunities
              </p>
            </div>
          </div>

          {/* Obsolete Skills Alert */}
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-amber-100 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Skills Alert</h3>
            </div>
            
            <div className="p-5 bg-amber-50 rounded-lg border border-amber-200">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-lg font-semibold text-amber-900 mb-2">
                    Declining Relevance
                  </h4>
                  <p className="text-amber-800 font-medium mb-2">
                    {currentField.obsoleteSkill}
                  </p>
                  <p className="text-sm text-amber-700 leading-relaxed">
                    This skill is becoming less relevant due to automation and new methodologies. 
                    Consider transitioning to emerging alternatives.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-gray-100 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Transition Strategy</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Gradually reduce dependency</li>
                <li>• Learn complementary skills</li>
                <li>• Focus on strategic applications</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Market Insights */}
        <div className="mt-12 bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            Market Insights for {currentField.name}
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600 mb-1">85%</div>
              <div className="text-sm text-gray-600">Job Growth Rate</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600 mb-1">$120k</div>
              <div className="text-sm text-gray-600">Average Salary</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">15k+</div>
              <div className="text-sm text-gray-600">Open Positions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">4.2</div>
              <div className="text-sm text-gray-600">Skill Demand Score</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FutureScape;