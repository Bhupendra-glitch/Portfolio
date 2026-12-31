export const RESUME_PDF_PATH = '/assets/aistudio/Bhupendra_Kumar_Sahu_10_7fcf11c7.pdf';

export const PROFILE = {
  name: 'Bhupendra Kumar Sahu',
  brand: 'BKS.DS',
  email: 'bhupendrasahu132004@gmail.com',
  github: 'https://github.com/Bhupendra-glitch',
  linkedin: 'https://www.linkedin.com/in/bhupendra-sahu-4aa30430b',
  leetcode: 'https://leetcode.com/u/Leetbhupendracode/',
  trackLine: 'Computer Science & Data Science · Minors: AI & ML / Robotics',
  roles: [
    'Machine Learning & Generative AI',
    'Full-Stack Data Systems',
    'Open-Source R&D Contributor',
    'Cloud & DevOps Engineering',
  ],
};

export interface HighlightMetric {
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const HIGHLIGHT_METRICS: HighlightMetric[] = [
  {
    value: 1000,
    suffix: '+',
    label: 'IPL Matches Processed',
    detail: '200K+ deliveries in IPLAnalysis',
  },
  {
    value: 85,
    suffix: '%+',
    label: 'ML Prediction Accuracy',
    detail: 'Match & live-score models',
  },
  {
    value: 10,
    suffix: 'K+',
    label: 'Forecast Records',
    detail: 'ARIMA & smoothing pipeline',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Students Engaged',
    detail: 'GDG SSTC workshops & events',
  },
];

export type ProjectCategory = 'AI / ML' | 'FinTech' | 'Analytics' | 'Full Stack';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  featured?: boolean;
  categories: ProjectCategory[];
  impact?: string;
  description: string;
  bulletPoints?: string[];
  tags: string[];
  link: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'iplanalysis',
    title: 'IPLAnalysis',
    subtitle: 'Independent Development',
    date: 'Nov 2025 – Apr 2026',
    featured: true,
    categories: ['AI / ML', 'Analytics'],
    impact: '85%+ accuracy · 60% faster analysis',
    description:
      'Interactive IPL Analytics Dashboard using Python, Streamlit, Pandas, and Plotly, processing 1,000+ matches and 200,000+ deliveries.',
    bulletPoints: [
      'Built an interactive IPL Analytics Dashboard using Python, Streamlit, Pandas, and Plotly, processing 1,000+ matches and 200,000+ deliveries.',
      'Developed 2 ML models for match-winner prediction and live-score forecasting, achieving 85%+ accuracy and reducing manual analysis time by 60%.',
      'Implemented 10+ interactive visualizations, player insights, Fantasy Team Generator, and real-time predictions.',
    ],
    tags: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Machine Learning', 'EDA'],
    link: 'https://github.com/Bhupendra-glitch/IPL-Analysis',
  },
  {
    id: 'credimerge',
    title: 'CrediMerge',
    subtitle: 'Independent Project',
    date: 'Jan 2026 – Apr 2026',
    featured: true,
    categories: ['FinTech', 'AI / ML', 'Full Stack'],
    impact: 'Loan consolidation & risk simulation',
    description:
      'AI-powered financial analytics platform designed to help users manage loans and understand their credit health.',
    bulletPoints: [
      'Provides loan consolidation analysis, cash-flow insights, financial risk simulation, and alternative credit health assessment to support smarter financial decisions.',
      'Built using modern full-stack technologies to make financial insights more accessible, transparent, and data-driven.',
    ],
    tags: ['Full Stack', 'AI / ML', 'Financial Analytics', 'Risk Simulation', 'Credit Health'],
    link: 'https://github.com/Bhupendra-glitch/Credimerge',
  },
  {
    id: 'predictdemand',
    title: 'PredictDemand',
    subtitle: 'Independent Project',
    date: 'Nov 2025 – Jan 2026',
    featured: true,
    categories: ['AI / ML', 'Analytics'],
    impact: '30%+ restocking efficiency · 70% less reporting',
    description:
      'AI-powered Demand Forecasting Web Application using Streamlit, processing 10K+ sales records with ARIMA and Exponential Smoothing models.',
    bulletPoints: [
      'Developed an AI-powered Demand Forecasting Web Application using Streamlit, processing 10K+ sales records with ARIMA and Exponential Smoothing models.',
      'Built 8+ interactive dashboard modules for EDA, forecasting, product analysis, and business intelligence.',
      'Automated demand recommendations and reporting, improving restocking efficiency by 30%+ and reducing manual reporting effort by 70%.',
    ],
    tags: ['Python', 'Streamlit', 'ARIMA', 'Exponential Smoothing', 'EDA', 'BI'],
    link: 'https://github.com/Bhupendra-glitch/Predictdemand',
  },
  {
    id: 'gigcred',
    title: 'GigCred',
    subtitle: 'HackBios Hackathon Finalist',
    date: '2025',
    categories: ['FinTech', 'AI / ML'],
    impact: 'HackBios Finalist',
    description:
      'AI-powered financial intelligence and credit-health platform for gig workers, freelancers, micro-merchants, and new-to-credit users.',
    bulletPoints: [
      'Provides explainable financial health scoring, cash-flow forecasting, risk insights, and personalized credit guidance.',
    ],
    tags: ['FinTech', 'Explainable AI', 'Cash-Flow Forecasting', 'Credit Scoring'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'churnpredictai',
    title: 'ChurnPredictAI Dashboard',
    subtitle: 'Customer Retention Platform',
    date: 'Jan 2026 – Apr 2026',
    categories: ['AI / ML', 'Analytics'],
    impact: '85%+ accuracy · 7,000+ records',
    description:
      'End-to-end customer segmentation and retention analytics platform analyzing over 7,000 customer records.',
    bulletPoints: [
      'Constructed predictive classification models reaching an overall accuracy of 85%+.',
      'Implemented K-Means clustering to extract 3 distinct strategic customer segments.',
      'Created real-time actionable recommendations reducing manual analysis cycle times by 60%.',
    ],
    tags: ['Python', 'XGBoost', 'LightGBM', 'Scikit-learn', 'Streamlit', 'Clustering'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'uplift-modeling',
    title: 'Experimentation Uplift Modeling',
    date: 'Feb 2026',
    categories: ['Analytics', 'AI / ML'],
    description:
      'Focuses on EDA and Uplift Modeling to predict customer response to marketing campaigns.',
    tags: ['EDA', 'Uplift Modeling', 'Marketing Analytics', 'Python'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'nlp-insights',
    title: 'NLP Insights from Unstructured Data',
    date: 'Mar 2026',
    categories: ['AI / ML'],
    description:
      'Performs Sentiment Analysis on unstructured text data using multiple NLP techniques.',
    tags: ['NLP', 'Sentiment Analysis', 'Text Mining', 'Python'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'campuselite',
    title: 'CampusElite',
    date: 'Ongoing',
    categories: ['Full Stack', 'AI / ML'],
    description:
      'AI-powered campus ecosystem for exam prep, coding practice, peer learning, and placement readiness.',
    tags: ['AI', 'EdTech', 'Full Stack', 'Community'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'mentalinsightai',
    title: 'MentalInsightAI',
    date: 'Ongoing',
    categories: ['AI / ML', 'Analytics'],
    description:
      'Analyzes behavioral data to provide personalized recommendations and predictive insights for mental and emotional well-being.',
    tags: ['AI', 'HealthTech', 'Machine Learning', 'Predictive Analytics'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'acemind',
    title: 'AceMind',
    date: 'Ongoing',
    categories: ['AI / ML'],
    description:
      'Intelligent poker-playing bot designed to analyze game states, evaluate hand strength, and model opponent behavior.',
    tags: ['AI', 'Game Theory', 'Bot', 'Strategy'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'alumni-connect',
    title: 'Alumni Connect',
    date: 'Ongoing',
    categories: ['Full Stack'],
    description:
      'Platform designed to bridge the gap between students and alumni through networking, mentorship, and career guidance.',
    tags: ['Networking', 'Mentorship', 'Community', 'Web App'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'twitter-sentiment',
    title: 'Twitter Sentiment Analysis',
    date: 'Mar 2026',
    categories: ['AI / ML'],
    description:
      'Predicting text sentiment (positive or negative) using machine learning and text extraction.',
    tags: ['NLP', 'Twitter API', 'Machine Learning', 'Sentiment Analysis'],
    link: 'https://github.com/Bhupendra-glitch',
  },
  {
    id: 'iris-classification',
    title: 'Iris Flower Classification',
    date: 'Jan 2026',
    categories: ['AI / ML'],
    description:
      'Classifies Iris flowers into Setosa, Versicolor, and Virginica using classical machine learning algorithms.',
    tags: ['Machine Learning', 'Classification', 'Scikit-learn', 'Data Science'],
    link: 'https://github.com/Bhupendra-glitch',
  },
];

export interface EducationItem {
  degree: string;
  institute: string;
  period: string;
  cpi: string;
  status: string;
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.S. in Data Science',
    institute: 'Indian Institute of Technology Madras',
    period: '2025 – Present',
    cpi: '7.25',
    status: 'Pursuing',
  },
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institute: 'Shri Shankaracharya Technical Campus',
    period: '2024 – Present',
    cpi: '7.5',
    status: 'Pursuing',
  },
];

export interface AchievementItem {
  title: string;
  org: string;
  description: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Top 10 Finalist — RaSoR',
    org: 'Ramanujan Society of Research, IIT Madras',
    description:
      'Selected among Top 10 out of 420+ participants for the TinyML: Bringing Neural Networks to Microcontrollers research.',
  },
  {
    title: 'Certificate of Presentation — IASCSI Conference',
    org: 'IIT Ropar',
    description:
      'Presented research at the Integrated Approaches for Sustainable Crop Science Innovation Conference.',
  },
  {
    title: 'Tier-1 Achiever — Google Cloud GenAI Study Jams 2024',
    org: 'GDG On Campus, SSTC',
    description:
      'Ranked among the Top 80 participants to achieve Tier 1 in the GenAI Study Jams program, with 80+ participants completing the Tier-1 journey.',
  },
  {
    title: 'Google Solution Challenge 2025 — Participant',
    org: 'Google Developer Groups',
    description:
      'Participated in the Google Developer Groups Solution Challenge, building a technology-driven solution for a real-world problem.',
  },
  {
    title: 'Finalist — HackBios Hackathon',
    org: 'GigCred',
    description:
      'Selected as a finalist for developing GigCred, an AI-powered financial intelligence and credit-health platform for gig workers, freelancers, micro-merchants, and new-to-credit users.',
  },
];

export interface ExperienceItem {
  id: string;
  role: string;
  type: string;
  company: string;
  focus: string;
  date: string;
  bullets: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'obliq',
    role: 'Open Source Contribution',
    type: 'Open Source',
    company: 'OBLIQ.in',
    focus: 'Framework Upgrade, CI/CD & Accessibility',
    date: 'Apr 2026 – May 2026',
    bullets: [
      "Upgraded the project to Next.js 16, improving the website's framework and performance.",
      'Integrated the contact form with a form service and implemented Lighthouse CI using GitHub Actions.',
      'Conducted a WCAG 2.1 AA accessibility audit, fixed Lighthouse CI issues, and successfully merged PR #185.',
    ],
    skills: ['Next.js 16', 'GitHub Actions', 'Lighthouse CI', 'WCAG 2.1 AA', 'Open Source'],
  },
  {
    id: 'iit-ropar',
    role: 'Summer Research Intern',
    type: 'Internship',
    company: 'Vicharanashala Lab for Education Design, IIT Ropar',
    focus: 'Open-Source Research & AI-Driven Educational Technology',
    date: 'May 2026 – Jun 2026',
    bullets: [
      'Worked on real-world open-source research and development projects under the mentorship of the VLED Lab team at IIT Ropar.',
      'Collaborated remotely on educational technology and AI-driven initiatives.',
      'Contributed to project research, documentation, testing, and development tasks and explored open-source repositories, tools, and research materials.',
    ],
    skills: ['Open-Source R&D', 'Educational Technology', 'AI Initiatives', 'Python'],
  },
  {
    id: 'gdg-sstc',
    role: 'Volunteer',
    type: 'Community',
    company: 'Google Developer Group – SSTC',
    focus: 'Cloud Computing & AI Community Initiatives',
    date: 'Nov 2025 – Jan 2026',
    bullets: [
      'Assisted in organizing cloud computing and AI workshops for students.',
      'Supported participants through hands-on labs and technical learning sessions.',
      'Promoted technology community growth through collaborative initiatives.',
    ],
    skills: ['Google Cloud', 'Vertex AI', 'Gemini', 'Streamlit'],
  },
  {
    id: 'gssoc',
    role: 'Open-Source Contributor',
    type: 'Open Source',
    company: 'GirlScript Summer of Code',
    focus: 'Open-Source Software Development',
    date: 'Jun 2025 – Nov 2025',
    bullets: [
      'Contributed to open-source projects by fixing bugs and implementing new features using Git and GitHub.',
      'Collaborated with developers to improve code quality and project functionality.',
      'Managed pull requests and issues using version control workflows.',
    ],
    skills: ['Git', 'GitHub', 'Open Source', 'Version Control'],
  },
];

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'languages', title: 'Languages & Tools', skills: ['Python', 'C++', 'Java'] },
  {
    id: 'backend',
    title: 'Backend & Databases',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'HTTP', 'Testing & Debugging'],
  },
  {
    id: 'ai',
    title: 'AI / ML',
    skills: ['Scikit-learn', 'TensorFlow', 'Keras', 'NLP', 'Generative AI', 'OpenCV'],
  },
  { id: 'data', title: 'Data', skills: ['NumPy', 'Pandas', 'Matplotlib', 'Power BI'] },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    skills: ['GCP', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'Jenkins', 'Nginx', 'Firebase'],
  },
  { id: 'core', title: 'Core', skills: ['DSA', 'OOP', 'System Design', 'Deployment', 'Testing & Debugging'] },
];

export const POSITIONS = [
  {
    role: 'Student Coordinator',
    org: 'GDG SSTC / Technical Community',
    date: '2025 – Present',
    bullets: [
      'Organized institute-level technical workshops and events engaging 500+ students.',
      'Coordinated technical sessions, registrations, and student participation.',
      'Supported students during AI, Cloud, and Generative AI hands-on workshops.',
      'Contributed to technical community growth through collaborative initiatives.',
    ],
  },
  {
    role: 'Open Source Contributor',
    org: 'GirlScript Summer of Code',
    date: 'Aug 2025 – Dec 2025',
    bullets: [
      'Contributed to open-source projects by implementing features and resolving issues.',
      'Collaborated with developers through GitHub, pull requests, and code reviews.',
      'Improved project functionality and code quality through collaborative development.',
    ],
  },
];

export const RELEVANT_COURSES = [
  { name: 'Applied Machine Learning using Python', ongoing: false },
  { name: 'Applied Deep Learning using Python', ongoing: false },
  { name: 'Google Cloud Computing & Generative AI', ongoing: false },
  { name: 'LangChain + LangGraph + LLaMA', ongoing: false },
  { name: 'Computer Vision', ongoing: false },
  { name: 'Deep Learning Techniques and Applications', ongoing: false },
  { name: 'Natural Language Processing', ongoing: false },
  { name: 'RAG', ongoing: true },
  { name: 'Statsmodels', ongoing: true },
  { name: 'Computer Networks', ongoing: false },
];

export const MARQUEE_ITEMS = [
  'Machine Learning',
  'Deep Learning',
  'Generative AI',
  'Full-Stack Systems',
  'Data Science',
  'Open Source R&D',
  'Cloud & DevOps',
  'Predictive Modeling',
];
