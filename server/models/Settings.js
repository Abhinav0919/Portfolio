import mongoose from 'mongoose';

const languageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    level: { type: String, required: true },
  },
  { _id: false }
);

const settingsSchema = new mongoose.Schema(
  {
    // Effectively a singleton document — there should only ever be one.
    name: { type: String, default: 'Abhinav Pandey' },
    role: { type: String, default: 'Software Developer' },
    roles: { type: [String], default: ['Software Developer', 'Full-Stack Developer', 'Java Developer'] },
    location: { type: String, default: 'Meerut, Uttar Pradesh, India' },
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
    tagline: { type: String, default: '' },
    objective: { type: String, default: '' },
    resumeUrl: { type: String, default: '/resume/Abhinav_Pandey_Resume.pdf' },
    social: {
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
    },
    languages: { type: [languageSchema], default: [] },
    interests: { type: [String], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
