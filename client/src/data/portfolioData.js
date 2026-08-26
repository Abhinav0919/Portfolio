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
  linkedin: 'https://linkedin.com/in/abhinav-pandey-19',
  github: '', // Not provided in resume — intentionally left blank, configurable later.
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
      { name: 'Node.js', level: 'Working Knowledge' },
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
