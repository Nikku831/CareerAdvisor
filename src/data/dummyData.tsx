export const skillsData = {
  technical: [
    'JavaScript/TypeScript',
    'React & Node.js',
    'Python & Data Analysis',
    'SQL & Database Design',
    'Cloud Computing (AWS)',
    'API Development',
    'Version Control (Git)'
  ],
  soft: [
    'Strategic Communication',
    'Cross-functional Leadership',
    'Complex Problem Solving',
    'Agile Project Management',
    'Creative Innovation',
    'Team Collaboration'
  ],
  learningStyles: [
    {
      name: 'Visual Learner',
      description: 'You excel with diagrams, charts, and visual representations. You prefer seeing concepts mapped out and benefit from infographics and visual workflows.'
    },
    {
      name: 'Analytical Thinker', 
      description: 'You learn best through logical progression and structured information. You enjoy breaking down complex problems into manageable components.'
    },
    {
      name: 'Practical Implementer',
      description: 'You thrive with hands-on experience and real-world applications. You prefer learning through doing and immediate practical application.'
    }
  ]
};

export const careerFields = {
  'ai-ml': {
    name: 'AI & Machine Learning',
    emergingSkills: ['Generative AI Development', 'MLOps & Model Deployment', 'Ethical AI & Bias Detection'],
    futureRoles: [
      { title: 'AI Ethics Specialist', description: 'Ensuring responsible AI development and deployment across organizations' },
      { title: 'Prompt Engineering Lead', description: 'Optimizing AI model interactions and developing advanced prompt strategies' }
    ],
    obsoleteSkill: 'Traditional Statistical Analysis'
  },
  'web-dev': {
    name: 'Web Development',
    emergingSkills: ['WebAssembly Integration', 'Edge Computing', 'Progressive Web Apps'],
    futureRoles: [
      { title: 'Full-Stack Cloud Architect', description: 'Designing scalable web applications with cloud-native architecture' },
      { title: 'Web Performance Specialist', description: 'Optimizing web applications for speed, accessibility, and user experience' }
    ],
    obsoleteSkill: 'jQuery & Legacy Frameworks'
  },
  'data-science': {
    name: 'Data Science',
    emergingSkills: ['Real-time Analytics', 'DataOps Automation', 'Graph Neural Networks'],
    futureRoles: [
      { title: 'Data Product Manager', description: 'Bridging technical data capabilities with business strategy and user needs' },
      { title: 'Augmented Analytics Engineer', description: 'Building intelligent systems that automate data discovery and insights' }
    ],
    obsoleteSkill: 'Manual Data Cleaning'
  }
};

export const learningTopics = [
  {
    title: 'Google Data Analytics Certificate',
    difficulty: 'Beginner',
    timeCommitment: '3-4 months',
    description: 'Prepare to become a cloud data analyst today.',
    tags: ['Data Analytics', 'Data Visualization', 'Tableau']
  },
  {
    title: 'Architecture of Cloud Computing',
    difficulty: 'Intermediate',
    timeCommitment: '2-4 weeks',
    description: 'Master cloud architecture fundamentals.',
    tags: ['Cloud Computing', 'Cloud Architecture', 'GCP']
},
  {
    title: 'Google Cybersecurity Professional Certificate',
    difficulty: 'Beginner',
    timeCommitment: '3-6 months',
    description: 'Master cybersecurity fundamentals.',
    tags: ['Cybersecurity', , 'Security Frameworks', 'Network Security']
}
];

export const projectIdeas = [
  {
    title: 'Personal Finance Dashboard',
    description: 'Build a comprehensive financial tracking application with data visualization, budgeting tools, and expense categorization.',
    skills: ['React', 'Chart.js', 'Node.js', 'Database Design'],
    estimatedTime: '2-3 weeks'
  },
  {
    title: 'AI-Powered Content Generator',
    description: 'Create a web application that uses AI APIs to generate and optimize content for different platforms and audiences.',
    skills: ['API Integration', 'AI/ML', 'JavaScript', 'UI/UX Design'],
    estimatedTime: '3-4 weeks'
  }
];