// Populates the database with Abhinav Pandey's resume-sourced content and
// creates the first admin user. Safe to re-run: it clears and re-inserts
// content collections, but skips creating the admin user if one already
// exists (so it won't overwrite a password you've since changed).
//
// Usage:
//   1. Fill in MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD in .env
//   2. npm run seed

import 'dotenv/config';
import connectDB from './config/db.js';
import mongoose from 'mongoose';

import User from './models/User.js';
import Project from './models/Project.js';
import Skill from './models/Skill.js';
import Education from './models/Education.js';
import Certification from './models/Certification.js';
import Settings from './models/Settings.js';

const projects = [
  {
    title: 'School Management System',
    slug: 'school-management-system',
    shortDescription: 'A web application to manage day-to-day school operations.',
    fullDescription:
      'Built a web application to manage day-to-day school operations, including student attendance, class monitoring, teacher reviews, and subject syllabus tracking.',
    features: [
      'Student attendance tracking',
      'Class monitoring',
      'Teacher reviews',
      'Subject syllabus tracking',
    ],
    technologies: ['HTML', 'CSS (Tailwind)', 'JavaScript', 'Node.js'],
    featured: true,
    order: 1,
  },
  {
    title: 'MeriGali',
    slug: 'merigali',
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
    featured: true,
    order: 2,
  },
  {
    title: 'Class Scheduler',
    slug: 'class-scheduler',
    shortDescription: 'A class scheduling application to organize and display timetables.',
    fullDescription:
      'Built a class scheduling application to organize and display timetables, using core Java and object-oriented programming concepts.',
    features: ['Timetable organization', 'Timetable display', 'Core Java / OOP design'],
    technologies: ['Java', 'OOP'],
    featured: false,
    order: 3,
  },
];

const skills = [
  { category: 'Programming', name: 'Java', level: 'Working Knowledge', order: 1 },
  { category: 'Programming', name: 'Object-Oriented Programming', level: 'Strong Foundation', order: 2 },
  { category: 'Programming', name: 'Data Structures', level: 'Strong Foundation', order: 3 },
  { category: 'Web Development', name: 'HTML', level: 'Working Knowledge', order: 1 },
  { category: 'Web Development', name: 'CSS', level: 'Working Knowledge', order: 2 },
  { category: 'Web Development', name: 'Tailwind CSS', level: 'Working Knowledge', order: 3 },
  { category: 'Web Development', name: 'JavaScript', level: 'Working Knowledge', order: 4 },
  { category: 'Web Development', name: 'Node.js', level: 'Working Knowledge', order: 5 },
  { category: 'Tools', name: 'Git / GitHub', level: 'Familiar', order: 1 },
  { category: 'Tools', name: 'Microsoft Word', level: 'Working Knowledge', order: 2 },
  { category: 'Tools', name: 'Microsoft PowerPoint', level: 'Working Knowledge', order: 3 },
  { category: 'Tools', name: 'Microsoft Excel', level: 'Working Knowledge', order: 4 },
  { category: 'Core', name: 'Problem Solving', level: 'Strong Foundation', order: 1 },
  { category: 'Core', name: 'Data Structures Fundamentals', level: 'Strong Foundation', order: 2 },
];

const education = [
  {
    degree: 'B.Tech, Information Technology',
    institution: 'Chaudhary Charan Singh University, Meerut',
    startDate: '2023',
    endDate: 'Present',
    type: 'university',
    order: 1,
  },
  {
    degree: 'Class XII',
    institution: 'Zenieth Convent School, Gorakhpur',
    endDate: '2022',
    score: '81.6%',
    type: 'school',
    order: 2,
  },
  {
    degree: 'Class X',
    institution: 'St. Thomas School, Khalilabad',
    endDate: '2020',
    score: '82%',
    type: 'school',
    order: 3,
  },
];

const certifications = [
  { title: 'Java Programming Certificate', issuer: 'CodTech IT Solutions', order: 1 },
  { title: 'Python for Beginners', issuer: 'LearnTube.ai', order: 2 },
];

const settingsDoc = {
  name: 'Abhinav Pandey',
  role: 'Software Developer',
  roles: ['Software Developer', 'Full-Stack Developer', 'Java Developer'],
  location: 'Meerut, Uttar Pradesh, India',
  email: 'abhinavpandey19september@gmail.com',
  phone: '+91-6387566251',
  tagline:
    'Final-year Information Technology student passionate about software development, problem solving, Java, and full-stack web technologies.',
  objective:
    'Final-year B.Tech (Information Technology) student with hands-on experience in Java, JavaScript, and full-stack web development through independent projects. Seeking an entry-level software development role or internship to apply programming and problem-solving skills while contributing to real-world products.',
  resumeUrl: '/resume/Abhinav_Pandey_Resume.pdf',
  social: {
    linkedin: 'https://linkedin.com/in/abhinav-pandey-19',
    github: '',
  },
  languages: [
    { name: 'Hindi', level: 'Native' },
    { name: 'English', level: 'Intermediate' },
  ],
  interests: ['Learning new technologies', 'Exploring tech trends', 'Watching movies and series'],
};

async function seed() {
  await connectDB();

  console.log('Seeding content collections…');
  await Promise.all([
    Project.deleteMany({}),
    Skill.deleteMany({}),
    Education.deleteMany({}),
    Certification.deleteMany({}),
  ]);
  await Project.insertMany(projects);
  await Skill.insertMany(skills);
  await Education.insertMany(education);
  await Certification.insertMany(certifications);

  await Settings.deleteMany({});
  await Settings.create(settingsDoc);

  const existingAdmin = await User.findOne();
  if (existingAdmin) {
    console.log('Admin user already exists — skipping admin creation.');
  } else if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    await User.create({
      name: 'Abhinav Pandey',
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });
    console.log(`Admin user created: ${process.env.ADMIN_EMAIL}`);
  } else {
    console.log(
      'ADMIN_EMAIL / ADMIN_PASSWORD not set in .env — no admin user created. Set them and re-run to create one.'
    );
  }

  console.log('Seed complete.');
  await mongoose.connection.close();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
