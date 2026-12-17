import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Application from '@/lib/models/Application';
import { getSession } from '@/lib/auth';

// GET /api/seeker/applications — seeker's own applications
export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'JobSeeker') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const applications = await Application.find({
      seekerId: session.id,
      status: { $ne: 'Deleted' },
    })
      .populate('jobId', 'jobName companyName status salaryDescription workingHours')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error('GET /api/seeker/applications error:', error);
    return NextResponse.json({ error: 'Failed to fetch applications.' }, { status: 500 });
  }
}
