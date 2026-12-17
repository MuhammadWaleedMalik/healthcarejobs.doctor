import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/lib/models/User';
import { getSession } from '@/lib/auth';

// PATCH /api/admin/users/[id] — ban or restore
export async function PATCH(req: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session || session.role !== 'Admin') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    const { status } = await req.json();

    if (!['Active', 'TemporarilyBanned'].includes(status)) {
      return NextResponse.json({ error: 'Invalid status.' }, { status: 400 });
    }

    const user = await User.findByIdAndUpdate(params.id, { status }, { new: true }).select('-password');
    if (!user) return NextResponse.json({ error: 'User not found.' }, { status: 404 });

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('PATCH /api/admin/users/[id] error:', error);
    return NextResponse.json({ error: 'Failed to update user.' }, { status: 500 });
  }
}

// DELETE /api/admin/users/[id] — hard delete user
export async function DELETE(_: Request, { params: routeParams }: { params: Promise<{ id: string }> }) {
  const params = await routeParams;
  try {
    const session = await getSession();
    if (!session || session.role !== 'Admin') return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });

    await connectDB();
    await User.findByIdAndUpdate(params.id, { status: 'Deleted' });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('DELETE /api/admin/users/[id] error:', error);
    return NextResponse.json({ error: 'Failed to delete user.' }, { status: 500 });
  }
}
