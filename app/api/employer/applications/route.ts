import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// GET /api/employer/applications — all applications for employer's jobs
export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'Employer') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const jobs = await Job.find({ employerId: session.id }).select('_id');
    const jobIds = jobs.map((j) => j._id);

    const applications = await Application.find({
      jobId: { $in: jobIds },
      status: { $ne: 'Deleted' },
    })
      .populate('jobId', 'jobName companyName status')
      .populate('seekerId', 'name email profession experience description phoneNumber')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications });
  } catch (error) {
    console.error('GET /api/employer/applications error:', error);
    return NextResponse.json({ error: 'Failed to fetch applications.' }, { status: 500 });
  }
}
