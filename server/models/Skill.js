import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    icon: { type: String, default: '' },
    level: {
      type: String,
      enum: ['Beginner', 'Familiar', 'Working Knowledge', 'Strong Foundation'],
      default: 'Familiar',
    },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
