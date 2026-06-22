import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  link?: string;
  github?: string;
  featured: boolean;
  category: string;
  order: number;
  createdAt: Date;
}

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true, trim: true, maxlength: 100 },
    description: { type: String, required: true, maxlength: 500 },
    technologies: [{ type: String, trim: true }],
    imageUrl: { type: String, default: '/images/project-placeholder.jpg' },
    link: { type: String },
    github: { type: String },
    featured: { type: Boolean, default: false },
    category: { type: String, trim: true, default: 'General' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ProjectSchema.index({ featured: -1, order: 1 });

export const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
