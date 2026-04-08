import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: String, default: 'Beginner' },
    availability: { type: String, default: 'Flexible' },
    ownerName: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model('Skill', skillSchema);
