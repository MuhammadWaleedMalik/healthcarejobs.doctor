import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import Application from '@/lib/models/Application';
import { getSession } from '@/lib/auth';

// GET /api/jobs/[id]
export async function GET(_: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    await connectDB();
    const job = await Job.findById(params.id).populate('employerId', 'name companyName email');
    if (!job) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });
    return NextResponse.json({ job });
  } catch (error) {
    console.error('GET /api/jobs/[id] error:', error);
    return NextResponse.json({ error: 'Failed to fetch job.' }, { status: 500 });
  }
}

// PATCH /api/jobs/[id] — employer updates their job
export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

    await connectDB();
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });

    if (session.role !== 'Admin' && job.employerId.toString() !== session.id) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    const body = await req.json();
    const updatable = ['jobName', 'description', 'workingHours', 'salaryDescription', 'companyName', 'experienceRequired', 'profession', 'location', 'status'];
    updatable.forEach((field) => {
      if (body[field] !== undefined) (job as any)[field] = body[field];
    });

    await job.save();
    return NextResponse.json({ success: true, job });
  } catch (error) {
    console.error('PATCH /api/jobs/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update job.' }, { status: 500 });
  }
}

// DELETE /api/jobs/[id] — employer/admin can delete
export async function DELETE(_: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

    await connectDB();
    const job = await Job.findById(params.id);
    if (!job) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });

    if (session.role !== 'Admin' && job.employerId.toString() !== session.id) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    await job.deleteOne();
    await Application.deleteMany({ jobId: params.id });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/jobs/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete job.' }, { status: 500 });
  }
}
