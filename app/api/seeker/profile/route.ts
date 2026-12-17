import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { getSession } from '@/lib/auth';

// PATCH /api/seeker/profile — update seeker profile
export async function PATCH(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== 'JobSeeker') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const body = await req.json();
    const { name, phoneNumber, description, experience, profession } = body;

    const user = await User.findByIdAndUpdate(
      session.id,
      { name, phoneNumber, description, experience, profession },
      { new: true }
    ).select('-password');

    if (!user) return NextResponse.json({ error: 'User not found.' }, { status: 404 });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('PATCH /api/seeker/profile error:', error);
    return NextResponse.json({ error: 'Failed to update profile.' }, { status: 500 });
  }
}
