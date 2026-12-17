import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Application from '@/lib/models/Application';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// PATCH /api/applications/[id] — employer accepts/rejects; seeker can also update status to Deleted
export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

    await connectDB();
    const application = await Application.findById(params.id).populate('jobId');
    if (!application) return NextResponse.json({ error: 'Application not found.' }, { status: 404 });

    const { status } = await req.json();

    if (session.role === 'Employer') {
      const job = application.jobId as any;
      if (job.employerId.toString() !== session.id) {
        return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
      }

      if (!['Accepted', 'Rejected'].includes(status)) {
        return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
      }

      application.status = status;
      await application.save();

      // If Accepted: close the job + reject all other applications
      if (status === 'Accepted') {
        await Job.findByIdAndUpdate(job._id, { status: 'Closed' });
        await Application.updateMany(
          { jobId: job._id, _id: { $ne: application._id } },
          { status: 'Rejected' }
        );
      }
    } else if (session.role === 'JobSeeker') {
      if (application.seekerId.toString() !== session.id) {
        return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
      }
      if (status !== 'Deleted') {
        return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
      }
      application.status = 'Deleted';
      await application.save();
    } else {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    return NextResponse.json({ success: true, application });
  } catch (error) {
    console.error('PATCH /api/applications/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update application.' }, { status: 500 });
  }
}

// DELETE /api/applications/[id] — seeker deletes
export async function DELETE(_: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });

    await connectDB();
    const application = await Application.findById(params.id);
    if (!application) return NextResponse.json({ error: 'Application not found.' }, { status: 404 });

    if (session.role !== 'Admin' && application.seekerId.toString() !== session.id) {
      return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
    }

    await application.deleteOne();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/applications/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete application.' }, { status: 500 });
  }
}
