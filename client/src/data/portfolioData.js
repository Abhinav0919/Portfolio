// Single source of truth for portfolio content.
// Every field here is sourced directly from Abhinav Pandey's resume.
// When the backend (server/) is built, these exports can be replaced
// with calls to /api/projects, /api/skills, /api/education, etc.
// without changing any component code.

export const profile = {
  name: 'Abhinav Pandey',
  role: 'Software Developer',
  roles: ['Software Developer', 'Full-Stack Developer', 'Java Developer'],
  location: 'Meerut, Uttar Pradesh, India',
  email: 'abhinavpandey19september@gmail.com',
  phone: '+91-6387566251',
  linkedin: 'https://www.linkedin.com/in/abhinav-pandey19',
  github: 'https://github.com/Abhinav0919',
  tagline:
    'Final-year Information Technology student passionate about software development, problem solving, Java, and full-stack web technologies.',
  objective:
    'Final-year B.Tech (Information Technology) student with hands-on experience in Java, JavaScript, and full-stack web development through independent projects. Seeking an entry-level software development role or internship to apply programming and problem-solving skills while contributing to real-world products.',
};

export const highlights = [
  {
    title: 'Java & OOP',
    description: 'Core programming and object-oriented development.',
    icon: 'Code',
  },
  {
    title: 'Data Structures',
    description: 'Problem-solving and DSA fundamentals.',
    icon: 'AccountTree',
  },
  {
    title: 'Full-Stack Development',
    description: 'Frontend and backend web development.',
    icon: 'Layers',
  },
  {
    title: 'Software Projects',
    description: 'Practical applications developed independently.',
    icon: 'Rocket',
  },
];

export const skills = [
  {
    category: 'Programming',
    items: [
      { name: 'Java', level: 'Working Knowledge' },
      { name: 'JavaScript', level: 'Working Knowledge' },
      { name: 'Object-Oriented Programming', level: 'Strong Foundation' },
      { name: 'Data Structures', level: 'Strong Foundation' },
    ],
  },
  {
    category: 'Web Development',
    items: [
      { name: 'HTML', level: 'Working Knowledge' },
      { name: 'CSS', level: 'Working Knowledge' },
      { name: 'Tailwind CSS', level: 'Working Knowledge' },
      { name: 'JavaScript', level: 'Working Knowledge' },
      { name: 'React', level: 'Working Knowledge' },
      { name: 'Node.js', level: 'Working Knowledge' },
      { name: 'Express', level: 'Working Knowledge' },
      { name: 'MongoDB', level: 'Working Knowledge' },
    ],
  },
  {
    category: 'Tools',
    items: [
      { name: 'Git / GitHub', level: 'Familiar' },
      { name: 'Microsoft Word', level: 'Working Knowledge' },
      { name: 'Microsoft PowerPoint', level: 'Working Knowledge' },
      { name: 'Microsoft Excel', level: 'Working Knowledge' },
    ],
  },
  {
    category: 'Core',
    items: [
      { name: 'Problem Solving', level: 'Strong Foundation' },
      { name: 'Data Structures Fundamentals', level: 'Strong Foundation' },
    ],
  },
];

export const projects = [
  {
    slug: 'kaunsacareer',
    title: 'KaunsaCareer',
    shortDescription:
      'A career guidance and college prediction platform for Indian students.',
    fullDescription:
      'Built a career guidance platform for Indian students, with a JEE Main college predictor for JoSAA and UPTAC/AKTU counselling, a college finder, a degrees explorer and a community space.',
    features: [
      'JEE Main college predictor',
      'College finder with MBA / PGDM options',
      'Trending degrees explorer',
      'Counselling plans',
      'Student community and jobs board',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    githubUrl: 'https://github.com/Abhinav0919/Kaunsacarrer',
    liveUrl: '',
    featured: true,
  },
  {
    slug: 'knowreal',
    title: 'KnowReal',
    shortDescription:
      'A demo web app for checking whether a video looks real or AI-generated.',
    fullDescription:
      'Built the interface for a video authenticity checker with file upload, a metadata check and a clear score and verdict. It currently runs in demo mode: the detection score is simulated until a real detection service is connected.',
    features: [
      'Drag-and-drop video upload',
      'Video metadata check',
      'Score and verdict screen (simulated in demo mode)',
      'Responsive layout',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Abhinav0919/Knowreal',
    liveUrl: 'https://abhinav0919.github.io/Knowreal/',
    featured: true,
  },
  {
    slug: 'knowfood',
    title: 'KnowFood',
    shortDescription:
      "Type a product barcode to see a food's Nutri-Score, nutrition facts and ingredients.",
    fullDescription:
      'Built a web app that looks up packaged food by barcode using the Open Food Facts API and shows its Nutri-Score, calories, sugar, fat, protein and ingredients.',
    features: [
      'Product lookup by barcode',
      'Nutri-Score badge',
      'Nutrition detail cards',
      'Input checks and clear error messages',
    ],
    technologies: ['JavaScript', 'Axios', 'Open Food Facts API', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Abhinav0919/knowFood',
    liveUrl: 'https://abhinav0919.github.io/knowFood/',
    featured: true,
  },
  {
    slug: 'potterhead',
    title: 'POTTERHEAD',
    shortDescription:
      'A Harry Potter explorer for books, spells and characters with live search.',
    fullDescription:
      'Built a web app that loads Harry Potter books, spells and characters from a public REST API, with live search in each section and a responsive layout.',
    features: [
      'Books, spells and characters sections',
      'Live search',
      'Characters color-coded by house',
      'Loading and error messages',
    ],
    technologies: ['JavaScript', 'REST API', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Abhinav0919/POTTERHEAD',
    liveUrl: 'https://abhinav0919.github.io/POTTERHEAD/',
    featured: false,
  },
  {
    slug: 'school-management-system',
    title: 'School Management System',
    shortDescription:
      'A web application to manage day-to-day school operations.',
    fullDescription:
      'Built a web application to manage day-to-day school operations, including student attendance, class monitoring, teacher reviews, and subject syllabus tracking.',
    features: [
      'Student attendance tracking',
      'Class monitoring',
      'Teacher reviews',
      'Subject syllabus tracking',
    ],
    technologies: ['HTML', 'CSS (Tailwind)', 'JavaScript', 'Node.js'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    slug: 'merigali',
    title: 'MeriGali',
    shortDescription:
      'A location-discovery platform for a single city, listing places to visit with details and reviews.',
    fullDescription:
      'Developed a location-discovery platform for a single city, listing places to visit along with details and reviews to help users plan visits.',
    features: [
      'Place listings for a single city',
      'Place details',
      'User reviews',
      'Google Maps integration',
    ],
    technologies: ['HTML', 'CSS (Tailwind)', 'JavaScript', 'Node.js', 'Google Maps API'],
    githubUrl: '',
    liveUrl: '',
    featured: true,
  },
  {
    slug: 'class-scheduler',
    title: 'Class Scheduler',
    shortDescription:
      'A class scheduling application to organize and display timetables.',
    fullDescription:
      'Built a class scheduling application to organize and display timetables, using core Java and object-oriented programming concepts.',
    features: ['Timetable organization', 'Timetable display', 'Core Java / OOP design'],
    technologies: ['Java', 'OOP'],
    githubUrl: '',
    liveUrl: '',
    featured: false,
  },
];

export const education = [
  {
    degree: 'B.Tech, Information Technology',
    institution: 'Chaudhary Charan Singh University, Meerut',
    startDate: '2023',
    endDate: 'Present',
    score: '',
    type: 'university',
  },
  {
    degree: 'Class XII',
    institution: 'Zenieth Convent School, Gorakhpur',
    startDate: '',
    endDate: '2022',
    score: '81.6%',
    type: 'school',
  },
  {
    degree: 'Class X',
    institution: 'St. Thomas School, Khalilabad',
    startDate: '',
    endDate: '2020',
    score: '82%',
    type: 'school',
  },
];

export const certifications = [
  {
    title: 'Java Programming Certificate',
    issuer: 'CodTech IT Solutions',
    date: '',
    credentialUrl: '',
  },
  {
    title: 'Python for Beginners',
    issuer: 'LearnTube.ai',
    date: '',
    credentialUrl: '',
  },
];

export const languages = [
  { name: 'Hindi', level: 'Native' },
  { name: 'English', level: 'Intermediate' },
];

export const interests = [
  'Learning new technologies',
  'Exploring tech trends',
  'Watching movies and series',
];
