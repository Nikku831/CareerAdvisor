import React from 'react';
import { Briefcase, GraduationCap, Award } from 'lucide-react';

const ExperienceTimeline: React.FC = () => {
  const timelineData = [
    {
      type: 'work',
      title: 'Senior Software Developer',
      company: 'Tech Solutions Inc.',
      period: '2022 - Present',
      description: 'Leading development of scalable web applications using React and Node.js',
      icon: Briefcase,
      color: 'bg-blue-500'
    },
    {
      type: 'work',
      title: 'Full Stack Developer',
      company: 'Digital Innovations',
      period: '2020 - 2022',
      description: 'Developed and maintained multiple client projects using modern web technologies',
      icon: Briefcase,
      color: 'bg-emerald-500'
    },
    {
      type: 'education',
      title: 'AWS Certified Solutions Architect',
      company: 'Amazon Web Services',
      period: '2021',
      description: 'Professional certification in cloud architecture and services',
      icon: Award,
      color: 'bg-orange-500'
    },
    {
      type: 'education',
      title: 'Bachelor of Computer Science',
      company: 'University of Technology',
      period: '2016 - 2020',
      description: 'Graduated with honors, specialized in software engineering',
      icon: GraduationCap,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
      
      <div className="space-y-8">
        {timelineData.map((item, index) => (
          <div key={index} className="relative flex items-start space-x-4">
            <div className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${item.color}`}>
              <item.icon className="h-4 w-4 text-white" />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h4>
                  <span className="text-sm text-gray-500 whitespace-nowrap ml-4">
                    {item.period}
                  </span>
                </div>
                
                <p className="text-blue-600 font-medium mb-2">
                  {item.company}
                </p>
                
                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;