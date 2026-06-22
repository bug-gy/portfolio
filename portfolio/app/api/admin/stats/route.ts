import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { Project } from '@/models/Project';
import { Experience } from '@/models/Experience';
import { ContactMessage } from '@/models/ContactMessage';
import { BlogPost } from '@/models/BlogPost';
import { getToken } from 'next-auth/jwt';

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req });
    if (!token) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();

    const [projects, experience, messages, unreadMessages, blogPosts, publishedPosts] =
      await Promise.all([
        Project.countDocuments(),
        Experience.countDocuments(),
        ContactMessage.countDocuments(),
        ContactMessage.countDocuments({ read: false }),
        BlogPost.countDocuments(),
        BlogPost.countDocuments({ published: true }),
      ]);

    return NextResponse.json({
      success: true,
      data: {
        projects,
        experience,
        messages,
        unreadMessages,
        blogPosts,
        publishedPosts,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats' },
      { status: 500 },
    );
  }
}
