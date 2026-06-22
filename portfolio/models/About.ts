import mongoose, { Schema, Document, Model } from 'mongoose';

interface ISkillCategory {
  category: string;
  items: string[];
}

interface ISocial {
  platform: string;
  url: string;
  icon: string;
}

export interface IAbout extends Document {
  name: string;
  title: string;
  tagline: string;
  bio: string;
  email: string;
  phone: string;
  location: string;
  profileImage: string;
  resumeFilename: string;
  skills: ISkillCategory[];
  interests: string[];
  socials: ISocial[];
}

const AboutSchema = new Schema<IAbout>(
  {
    name: { type: String, required: true, trim: true, default: 'Alex Chen' },
    title: { type: String, required: true, trim: true, default: 'Computer Engineering Student' },
    tagline: { type: String, trim: true },
    bio: { type: String, required: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
    profileImage: { type: String, default: '/images/placeholder-profile.jpg' },
    resumeFilename: { type: String, default: 'resume.pdf' },
    skills: [
      {
        category: { type: String, required: true },
        items: [String],
      },
    ],
    interests: [String],
    socials: [
      {
        platform: { type: String, required: true },
        url: { type: String, required: true },
        icon: { type: String },
      },
    ],
  },
  { timestamps: true },
);

export const About: Model<IAbout> =
  mongoose.models.About || mongoose.model<IAbout>('About', AboutSchema);
