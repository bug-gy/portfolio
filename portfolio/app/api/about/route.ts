import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { About } from '@/models/About';
import { getToken } from 'next-auth/jwt';

export async function GET() {
  try {
    await connectDB();
    const about = await About.findOne();
    if (!about) {
      return NextResponse.json(
        { success: false, error: 'About section not found' },
        { status: 404 },
      );
    }
    return NextResponse.json({ success: true, data: about });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch about section' },
      { status: 500 },
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const token = await getToken({ req });
    if (!token) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const body = await req.json();
    const about = await About.findOneAndUpdate({}, body, {
      new: true,
      upsert: true,
      runValidators: true,
    });

    return NextResponse.json({ success: true, data: about });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to update about section' },
      { status: 500 },
    );
  }
}
