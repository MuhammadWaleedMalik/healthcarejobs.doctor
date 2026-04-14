import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';

// GET /api/professionals — public list of employers and seekers
export async function GET() {
  try {
    await connectDB();
    const employers = await User.find({ role: 'Employer', status: 'Active' })
      .select('name email companyName description profession')
      .limit(30);
    const seekers = await User.find({ role: 'JobSeeker', status: 'Active' })
      .select('name email description profession experience')
      .limit(30);

    return NextResponse.json({ employers, seekers });
  } catch (error) {
    console.error('GET /api/professionals error:', error);
    return NextResponse.json({ error: 'Failed to fetch professionals.' }, { status: 500 });
  }
}
