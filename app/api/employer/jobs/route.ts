import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import Application from '@/lib/models/Application';
import { getSession } from '@/lib/auth';

// GET /api/employer/jobs — employer's own jobs with application count
export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== 'Employer') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const jobs = await Job.find({ employerId: session.id }).sort({ createdAt: -1 });

    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const appCount = await Application.countDocuments({ jobId: job._id, status: { $ne: 'Deleted' } });
        return { ...job.toObject(), applicationCount: appCount };
      })
    );

    return NextResponse.json({ jobs: jobsWithCounts });
  } catch (error) {
    console.error('GET /api/employer/jobs error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs.' }, { status: 500 });
  }
}
