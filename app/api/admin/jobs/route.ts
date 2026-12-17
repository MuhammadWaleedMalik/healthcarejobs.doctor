import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// GET /api/admin/jobs — all jobs for admin
export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'Admin') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const jobs = await Job.find().populate('employerId', 'name email companyName').sort({ createdAt: -1 });
    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('GET /api/admin/jobs error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs.' }, { status: 500 });
  }
}
