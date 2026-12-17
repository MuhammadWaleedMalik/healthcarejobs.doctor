import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// GET /api/jobs — public approved jobs
export async function GET() {
  try {
    await connectDB();
    const jobs = await Job.find({ status: 'Approved' })
      .populate('employerId', 'name companyName email')
      .sort({ createdAt: -1 });

    return NextResponse.json({ jobs });
  } catch (error) {
    console.error('GET /api/jobs error:', error);
    return NextResponse.json({ error: 'Failed to fetch jobs.' }, { status: 500 });
  }
}

// POST /api/jobs — employer creates job
export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    if (session.role !== 'Employer') return NextResponse.json({ error: 'Only employers can post jobs.' }, { status: 403 });

    await connectDB();
    const body = await req.json();
    const { jobName, description, workingHours, salaryDescription, companyName, experienceRequired, profession, location } = body;

    if (!jobName || !description || !workingHours || !salaryDescription || !companyName || !experienceRequired) {
      return NextResponse.json({ error: 'All required fields must be filled.' }, { status: 400 });
    }

    const job = await Job.create({
      jobName,
      description,
      workingHours,
      salaryDescription,
      companyName,
      experienceRequired,
      profession,
      location,
      employerId: session.id,
      status: 'PendingApproval',
    });

    return NextResponse.json({ success: true, job }, { status: 201 });
  } catch (error) {
    console.error('POST /api/jobs error:', error);
    return NextResponse.json({ error: 'Failed to create job.' }, { status: 500 });
  }
}
