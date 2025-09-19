import React from 'react';
import { Target, Clock, Award, Layers, Code, Rocket, Users, BookOpen } from 'lucide-react';
import { learningTopics, projectIdeas } from '../data/dummyData';

const LearningSprints: React.FC = () => {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const topicLinks = [
    'https://www.cloudskillsboost.google/paths/420',
    'https://www.geeksforgeeks.org/cloud-computing/architecture-of-cloud-computing/',
    'https://www.cloudskillsboost.google/paths/419'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-emerald-600 rounded-xl">
              <Target className="h-10 w-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Adaptive Skill Sprints
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Accelerate your learning with curated topics and hands-on projects designed for your skill level and career goals.
          </p>
        </div>

        {/* Learning Topics Section */}
        <div className="mb-16">
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Suggested Learning Topics</h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {learningTopics.map((topic, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 leading-tight">
                    {topic.title}
                  </h3>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getDifficultyColor(topic.difficulty)}`}>
                    {topic.difficulty}
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {topic.description}
                </p>

                <div className="space-y-4">
                  <div className="flex items-center space-x-3 text-sm">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-700">
                      <strong>Duration:</strong> {topic.timeCommitment}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {topic.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <a
                    href={topicLinks[index] || 'https://grow.google/certificates/'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Rocket className="h-4 w-4" />
                    <span>Start Learning</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mini Projects Section */}
        <div>
          <div className="flex items-center space-x-3 mb-8">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <Layers className="h-6 w-6 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Mini-Project Ideas</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {projectIdeas.map((project, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-3 bg-emerald-100 rounded-lg">
                    <Code className="h-6 w-6 text-emerald-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center space-x-3 text-sm text-gray-500">
                      <Clock className="h-4 w-4" />
                      <span>{project.estimatedTime}</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Skills You'll Practice:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button className="flex-1 bg-emerald-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-emerald-700 transition-colors duration-200 flex items-center justify-center space-x-2">
                    <Rocket className="h-4 w-4" />
                    <span>Start Project</span>
                  </button>
                  <button className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200">
                    <Users className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Path Recommendations */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-8 text-white">
          <div className="text-center">
            <Award className="h-12 w-12 mx-auto mb-4 text-blue-100" />
            <h3 className="text-2xl font-bold mb-4">Ready for Advanced Learning?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Based on your progress, you might be ready for specialized learning paths. 
              Unlock advanced courses and certification programs tailored to your career goals.
            </p>
            <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition-colors duration-200">
              Explore Advanced Paths
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningSprints;
