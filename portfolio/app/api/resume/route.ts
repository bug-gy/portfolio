import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { About } from '@/models/About';
import { Experience } from '@/models/Experience';
import { Project } from '@/models/Project';
import { ResumeData } from '@/types';

export async function GET() {
  try {
    await connectDB();

    const [about, experience, projects] = await Promise.all([
      About.findOne(),
      Experience.find().sort({ startDate: -1 }),
      Project.find({ featured: true }).sort({ order: 1 }).limit(4),
    ]);

    if (!about) {
      return NextResponse.json(
        { success: false, error: 'Profile data not found' },
        { status: 404 },
      );
    }

    const resumeData: ResumeData = {
      profile: {
        name: about.name,
        title: about.title,
        email: about.email,
        phone: about.phone,
        location: about.location,
        bio: about.bio,
      },
      skills: about.skills,
      experience: experience.map((e) => ({
        _id: e._id.toString(),
        company: e.company,
        role: e.role,
        duration: e.duration,
        description: e.description,
        technologies: e.technologies,
        startDate: e.startDate.toISOString(),
        endDate: e.endDate?.toISOString() || null,
        order: e.order,
        createdAt: e.createdAt.toISOString(),
      })),
      projects: projects.map((p) => ({
        _id: p._id.toString(),
        title: p.title,
        description: p.description,
        technologies: p.technologies,
        imageUrl: p.imageUrl,
        link: p.link,
        github: p.github,
        featured: p.featured,
        category: p.category,
        order: p.order,
        createdAt: p.createdAt.toISOString(),
      })),
      interests: about.interests,
      socials: about.socials,
    };

    return NextResponse.json({ success: true, data: resumeData });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to generate resume data' },
      { status: 500 },
    );
  }
}
