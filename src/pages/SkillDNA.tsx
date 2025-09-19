import React, { useState } from 'react';
import { Brain, Code, Users, Lightbulb, Award, Clock } from 'lucide-react';
import FileUpload from '../components/FileUpload';
import LoadingSpinner from '../components/LoadingSpinner';
import { skillsData } from '../data/dummyData';
import { useAuth } from '../contexts/AuthContext';

const SkillDNA: React.FC = () => {
  const [manualInput, setManualInput] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const { user, updateProfile } = useAuth();

  const handleAnalyze = async () => {
    if (!manualInput.trim() && !selectedFile) {
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Generate random learning style
    const randomStyle = skillsData.learningStyles[
      Math.floor(Math.random() * skillsData.learningStyles.length)
    ];

    const analysisResults = {
      technicalSkills: skillsData.technical,
      softSkills: skillsData.soft,
      learningStyle: randomStyle
    };

    setResults(analysisResults);

    // Update user profile with analysis results
    if (user) {
      updateProfile({
        skillsAnalysis: {
          ...analysisResults,
          analysisDate: new Date().toISOString()
        },
        ...(selectedFile && {
          resume: {
            fileName: selectedFile.name,
            uploadDate: new Date().toISOString(),
            fileSize: selectedFile.size
          }
        })
      });
    }
    
    setIsAnalyzing(false);
  };

  const resetAnalysis = () => {
    setResults(null);
    setManualInput('');
    setSelectedFile(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <div className="p-4 bg-blue-600 rounded-xl">
              <Brain className="h-10 w-10 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Skill DNA Profiler
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover your unique skill profile through advanced analysis of your experience and expertise.
          </p>
        </div>

        {!results ? (
          <div className="bg-white rounded-xl shadow-lg p-8">
            {/* File Upload Section */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Upload Your Resume
              </h3>
              <FileUpload onFileSelect={setSelectedFile} />
            </div>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500 font-medium">OR</span>
              </div>
            </div>

            {/* Manual Input Section */}
            <div className="mb-8">
              <label htmlFor="experience" className="block text-lg font-semibold text-gray-900 mb-4">
                Describe Your Experience
              </label>
              <textarea
                id="experience"
                rows={6}
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="Tell us about your professional experience, projects you've worked on, technologies you've used, and skills you've developed. The more detailed, the better our analysis will be..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-gray-700"
              />
            </div>

            {/* Analyze Button */}
            <div className="text-center">
              {isAnalyzing ? (
                <LoadingSpinner message="Analyzing your skills and experience..." />
              ) : (
                <button
                  onClick={handleAnalyze}
                  disabled={!manualInput.trim() && !selectedFile}
                  className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Brain className="mr-2 h-5 w-5" />
                  Analyze My Skills
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Results Header */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your Skill DNA Analysis
              </h2>
              <p className="text-gray-600">
                Based on your experience, here's your personalized skill profile
              </p>
            </div>

            {/* Technical Skills */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <Code className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Technical Skills</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.technicalSkills.map((skill: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg"
                  >
                    <Award className="h-4 w-4 text-blue-600" />
                    <span className="text-gray-900 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-emerald-100 rounded-lg">
                  <Users className="h-6 w-6 text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Soft Skills</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {results.softSkills.map((skill: string, index: number) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg"
                  >
                    <Lightbulb className="h-4 w-4 text-emerald-600" />
                    <span className="text-gray-900 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Style */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <Brain className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Your Learning Style</h3>
              </div>
              
              <div className="bg-indigo-50 rounded-lg p-6">
                <h4 className="text-lg font-semibold text-indigo-900 mb-3">
                  {results.learningStyle.name}
                </h4>
                <p className="text-indigo-800 leading-relaxed">
                  {results.learningStyle.description}
                </p>
              </div>
            </div>

            {/* Reset Button */}
            <div className="text-center">
              <button
                onClick={resetAnalysis}
                className="inline-flex items-center px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200"
              >
                <Clock className="mr-2 h-4 w-4" />
                Analyze Different Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillDNA;