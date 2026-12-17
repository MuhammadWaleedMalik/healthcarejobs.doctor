import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Job from '@/lib/models/Job';
import { getSession } from '@/lib/auth';

// PATCH /api/admin/jobs/[id] — approve or disapprove
export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session || session.role !== 'Admin') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const { status } = await req.json();

    if (!['Approved', 'PendingApproval', 'Closed'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
    }

    const job = await Job.findByIdAndUpdate(params.id, { status }, { new: true });
    if (!job) return NextResponse.json({ error: 'Job not found.' }, { status: 404 });

    return NextResponse.json({ success: true, job });
  } catch (error) {
    console.error('PATCH /api/admin/jobs/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update job.' }, { status: 500 });
  }
}

// DELETE /api/admin/jobs/[id]
export async function DELETE(_: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session || session.role !== 'Admin') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    await Job.findByIdAndDelete(params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/admin/jobs/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete job.' }, { status: 500 });
  }
}
