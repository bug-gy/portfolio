import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IExperience extends Document {
  company: string;
  role: string;
  duration: string;
  description: string[];
  technologies: string[];
  startDate: Date;
  endDate?: Date;
  order: number;
  createdAt: Date;
}

const ExperienceSchema = new Schema<IExperience>(
  {
    company: { type: String, required: true, trim: true, maxlength: 100 },
    role: { type: String, required: true, trim: true, maxlength: 100 },
    duration: { type: String, required: true, trim: true },
    description: [{ type: String, trim: true }],
    technologies: [{ type: String, trim: true }],
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ExperienceSchema.index({ order: 1 });

export const Experience: Model<IExperience> =
  mongoose.models.Experience ||
  mongoose.model<IExperience>('Experience', ExperienceSchema);
