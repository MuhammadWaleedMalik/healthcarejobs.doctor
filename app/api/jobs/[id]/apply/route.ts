import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// POST /api/jobs/[id]/apply — seeker applies
export async function POST(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Please log in to apply.' }, { status: 401 });
    if (session.role !== 'JobSeeker') return NextResponse.json({ error: 'Only job seekers can apply.' }, { status: 403 });

    await connectDB();

    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });
    if (job.status !== 'Approved') return NextResponse.json({ error: 'This job is not accepting applications.' }, { status: 400 });

    const body = await req.json();
    const { coverLetter } = body;

    const existing = await Application.findOne({ jobId: params.id, seekerId: session.id });
    if (existing) return NextResponse.json({ error: 'You have already applied to this job.' }, { status: 409 });

    const application = await Application.create({
      jobId: params.id,
      seekerId: session.id,
      coverLetter,
      status: 'Pending',
    });

    return NextResponse.json({ success: true, application }, { status: 201 });
  } catch (error) {
    console.error('POST /api/jobs/[id]/apply error:', error);
    return NextResponse.json({ error: 'Failed to submit application.' }, { status: 500 });
  }
}
