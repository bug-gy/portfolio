import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { ContactMessage } from '@/models/ContactMessage';
import { getToken } from 'next-auth/jwt';
import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function GET(req: NextRequest) {
  try {
    const token = await getToken({ req });
    if (!token) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const read = searchParams.get('read');
    const query: any = {};
    if (read === 'true') query.read = true;
    if (read === 'false') query.read = false;

    const messages = await ContactMessage.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: messages });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch messages' },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { success: false, error: 'Name, email, and message are required' },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email address' },
        { status: 400 },
      );
    }

    const message = await ContactMessage.create({
      name: body.name,
      email: body.email,
      message: body.message,
    });

    // Send email notification if Resend is configured
    if (resend && process.env.CONTACT_EMAIL) {
      try {
        await resend.emails.send({
          from: process.env.EMAIL_FROM || 'Portfolio <noreply@yourdomain.com>',
          to: process.env.CONTACT_EMAIL,
          subject: `Portfolio Contact: ${body.name}`,
          html: `
            <h2>New Contact Message</h2>
            <p><strong>Name:</strong> ${body.name}</p>
            <p><strong>Email:</strong> ${body.email}</p>
            <p><strong>Message:</strong></p>
            <p>${body.message.replace(/\n/g, '<br>')}</p>
            <hr>
            <p><small>Received at ${new Date().toLocaleString()}</small></p>
          `,
        });
      } catch (emailError) {
        console.error('Failed to send email notification:', emailError);
      }
    }

    return NextResponse.json(
      { success: true, data: message },
      { status: 201 },
    );
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to send message' },
      { status: 500 },
    );
  }
}
