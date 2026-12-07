export type ProjectFilterCategory =
  | 'All'
  | 'AI & Computer Vision'
  | 'Full-Stack & Mobile';

export type ProjectCategory = Exclude<ProjectFilterCategory, 'All'>;

export interface ProfileData {
  name: string;
  headline: string;
  summary: string;
  location: string;
  availabilityBadge: string;
  email: string;
  phone: string;
  profileImage: string;
  resumeFile: string;
  socials: {
    github: string;
    githubUsername: string;
    linkedin: string;
  };
  focusAreas: {
    label: string;
    detail: string;
  }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  timeline: string;
  isOngoing?: boolean;
  categoryLabel: string;
  categories: ProjectCategory[];
  description: string;
  architectureOverview: string;
  highlights: string[];
  techStack: string[];
  relatedSkills: string[];
  repoUrl?: string;
}

export type SkillIconName =
  | 'Code2'
  | 'Layers'
  | 'BrainCircuit'
  | 'Database'
  | 'Cpu';

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: SkillIconName;
  skills: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  major: string;
  period: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: string;
}

export const PROFILE: ProfileData = {
  name: 'John Benedict M. Hornilla',
  headline: 'Data Analyst | Software Developer',
  summary:
    'Fourth-year Bachelor of Science in Computer Science student (Major in Intelligent Systems) with a strong foundation in full-stack software development, web and mobile applications, AI/computer vision, and analytical problem-solving. Proven ability to build practical technical solutions and adapt quickly in fast-paced environments.',
  location: 'Santa Cruz, Laguna, Philippines',
  availabilityBadge: 'BSCS Intelligent Systems • Class of 2027',
  email: 'johnbenedict.hornilla@gmail.com',
  phone: '09772540314',
  profileImage: 'profile.jpg',
  resumeFile: 'John_Benedict_Hornilla_Resume.pdf',
  socials: {
    github: 'https://github.com/J-Benedict',
    githubUsername: 'J-Benedict',
    linkedin: 'https://www.linkedin.com/in/hornilla-john-benedict-m-32961a380/',
  },
  focusAreas: [
    {
      label: 'Intelligent Systems',
      detail: 'Voice AI pipelines, speech-to-text, and real-time computer vision',
    },
    {
      label: 'Full-Stack Engineering',
      detail: 'React 18, TypeScript, Node.js/Express, FastAPI, and Flutter',
    },
    {
      label: 'Data & Persistence',
      detail: 'PostgreSQL (Neon.tech), MySQL, SQLite, and analytical workflows',
    },
    {
      label: 'Audio & Signal Processing',
      detail: 'Browser-native Web Audio DSP for noise-filtered speech capture',
    },
  ],
};

export const PROJECT_FILTER_CATEGORIES: ProjectFilterCategory[] = [
  'All',
  'AI & Computer Vision',
  'Full-Stack & Mobile',
];

/**
 * Strictly ordered reverse-chronologically (Latest -> Oldest).
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'valumni-ai-voice-assistant',
    title:
      'VAlumni: Alumni Office System Integrated AI Voice Assistant for Exit Interviews',
    role: 'Solo Developer (Undergraduate Thesis)',
    timeline: 'May 2026 – Present',
    isOngoing: true,
    categoryLabel: 'AI & Computer Vision / Full-Stack',
    categories: ['AI & Computer Vision', 'Full-Stack & Mobile'],
    description:
      'Architected and developed an end-to-end AI voice exit-interview platform for graduating BSIT and BSCS students at Laguna State Polytechnic University. Engineered a responsive web interface with React 18, Vite, Tailwind CSS, and a client-side Web Audio DSP pipeline delivering clean, noise-filtered real-time voice capture directly in the browser.',
    architectureOverview:
      'Combines a React 18 + Tailwind CSS frontend and client-side Web Audio DSP capture layer with a Node.js/Express application server, a Python FastAPI inference microservice running faster-whisper for speech-to-text transcription, and hybrid PostgreSQL (Neon.tech) + SQLite persistence.',
    highlights: [
      'Built a browser-native Web Audio DSP pipeline to filter ambient noise before audio streaming and transcription.',
      'Integrated FastAPI with faster-whisper to convert graduating BSIT and BSCS student voice responses into structured interview transcripts.',
      'Designed dual-database support leveraging cloud PostgreSQL (Neon.tech) and local SQLite alongside a Node.js/Express backend.',
      'Developed an accessible, responsive exit-interview workflow tailored for the LSPU Alumni Office.',
    ],
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Web Audio DSP',
      'Node.js',
      'Express',
      'FastAPI',
      'faster-whisper',
      'PostgreSQL (Neon.tech)',
      'SQLite',
    ],
    relatedSkills: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Web Audio DSP',
      'Node.js',
      'Express',
      'FastAPI',
      'faster-whisper (Speech-to-Text)',
      'PostgreSQL (Neon.tech)',
      'SQLite',
      'JavaScript (ES6+)',
      'TypeScript',
      'Python',
      'SQL',
    ],
    repoUrl: 'https://github.com/J-Benedict/VAlumni',
  },
  {
    id: 'fsl-alphabet-recognition',
    title:
      'Computer Vision-Based Filipino Sign Language (FSL) Alphabet Recognition System',
    role: 'Project Developer',
    timeline: 'October 2026 – November 2026',
    isOngoing: false,
    categoryLabel: 'AI & Computer Vision',
    categories: ['AI & Computer Vision'],
    description:
      'Collaborated and developed a real-time hand gesture detection and classification pipeline using Python and OpenCV, converting live Filipino Sign Language alphabet signs into instant on-screen text to improve communication accessibility.',
    architectureOverview:
      'Captures live video frames via OpenCV, preprocesses and normalizes hand region features with NumPy, and classifies Filipino Sign Language alphabet gestures in real time for instant text display.',
    highlights: [
      'Implemented real-time video capture and frame preprocessing using Python, OpenCV, and NumPy.',
      'Designed hand gesture detection and classification logic tailored to Filipino Sign Language (FSL) alphabet signs.',
      'Rendered live translated on-screen text feedback with low latency to support accessible communication.',
    ],
    techStack: ['Python', 'OpenCV', 'NumPy', 'Computer Vision'],
    relatedSkills: ['Python', 'OpenCV', 'NumPy'],
    repoUrl: 'https://github.com/J-Benedict/FSL-Alphabet-Recognition-CSST106-Rhodes_Island',
  },
  {
    id: 'get-goods-ecommerce',
    title: 'Get Goods E-Commerce Web and Mobile Application',
    role: 'Project Developer',
    timeline: 'October 2024 – December 2024',
    isOngoing: false,
    categoryLabel: 'Full-Stack & Mobile',
    categories: ['Full-Stack & Mobile'],
    description:
      'Collaborated and developed a cross-platform mobile application in Flutter and Dart paired with a responsive web storefront built with HTML5, CSS3, and MySQL, providing customers with seamless multi-device browsing and order management.',
    architectureOverview:
      'Synchronizes a cross-platform Flutter/Dart mobile application and a responsive HTML5/CSS3 web storefront over a shared MySQL relational database schema for products, customers, and orders.',
    highlights: [
      'Engineered a cross-platform mobile storefront in Flutter and Dart for smooth product browsing and checkout.',
      'Built a complementary responsive web interface using HTML5 and CSS3 for desktop and mobile browsers.',
      'Structured relational MySQL tables to unify product inventory and customer order management across platforms.',
    ],
    techStack: ['Flutter', 'Dart', 'HTML5', 'CSS3', 'MySQL'],
    relatedSkills: ['Flutter', 'Dart', 'HTML5', 'CSS3', 'MySQL', 'SQL'],
    repoUrl: 'https://github.com/J-Benedict/appgetgoods',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    description:
      'Core languages for systems logic, web interfaces, mobile apps, and database querying.',
    iconName: 'Code2',
    skills: [
      'Python',
      'JavaScript (ES6+)',
      'TypeScript',
      'Dart',
      'C++',
      'SQL',
      'HTML5',
      'CSS3',
    ],
  },
  {
    id: 'frameworks',
    title: 'Web, Mobile & Backend Frameworks',
    description:
      'Modern UI libraries, cross-platform mobile SDKs, and high-throughput API backends.',
    iconName: 'Layers',
    skills: [
      'React 18',
      'Vite',
      'Node.js',
      'Express',
      'FastAPI',
      'Flutter',
      'Tailwind CSS',
    ],
  },
  {
    id: 'ai-cv-data',
    title: 'AI, Computer Vision & Data Analytics',
    description:
      'Applied speech recognition, real-time visual processing, browser DSP, and simulation modeling.',
    iconName: 'BrainCircuit',
    skills: [
      'faster-whisper (Speech-to-Text)',
      'OpenCV',
      'NumPy',
      'Web Audio DSP',
      'Agent-Based Modeling (GAMA Platform)',
    ],
  },
  {
    id: 'databases-cloud',
    title: 'Databases & Cloud Services',
    description:
      'Relational and serverless data platforms supporting scalable full-stack workloads.',
    iconName: 'Database',
    skills: [
      'PostgreSQL (Neon.tech)',
      'MySQL',
      'SQLite',
      'Supabase',
      'Firebase',
    ],
  },
  {
    id: 'tools-embedded',
    title: 'Tools, Networking & Embedded Systems',
    description:
      'Developer tooling, simulation environments, microcontroller prototyping, and productivity suites.',
    iconName: 'Cpu',
    skills: [
      'Git',
      'GitHub',
      'VS Code',
      'Google Colab',
      'Cisco Packet Tracer',
      'ESP32',
      '3D Printing',
      'Microsoft Office',
    ],
  },
];

export function projectMatchesSkill(
  project: ProjectItem,
  skill: string | null,
): boolean {
  if (!skill) return false;
  const normalized = skill.trim().toLowerCase();
  return (
    project.techStack.some((item) => item.toLowerCase() === normalized) ||
    project.relatedSkills.some((item) => item.toLowerCase() === normalized)
  );
}

export const EDUCATION: EducationItem = {
  institution: 'Laguna State Polytechnic University (LSPU)',
  location: 'Santa Cruz, Laguna',
  degree: 'Bachelor of Science in Computer Science',
  major: 'Major in Intelligent Systems',
  period: '2023 – 2027',
  highlights: [
    'Fourth-year Computer Science undergraduate specializing in Intelligent Systems.',
    'Undergraduate Thesis: Solo developer of VAlumni, an AI voice assistant exit-interview system for graduating BSIT and BSCS students.',
    'Applied coursework across AI, computer vision, data analytics, full-stack web/mobile development, and embedded systems.',
  ],
};

/**
 * Strictly ordered reverse-chronologically (Latest -> Oldest).
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'certiport-data-analytics',
    title: 'IT Specialist – Data Analytics',
    issuer: 'Certiport | Pearson',
    date: 'September 2026',
    category: 'Data Analytics',
  },
  {
    id: 'codechum-java-se-1',
    title: 'Java Software Engineering 1',
    issuer: 'CodeChum | LSPU',
    date: 'November 2025',
    category: 'Software Engineering',
  },
];
