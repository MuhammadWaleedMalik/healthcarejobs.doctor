'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Users, Briefcase, ShieldCheck, CheckCircle, XCircle, Trash2, Ban, RotateCcw, AlertCircle } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const navItems = [
  { href: '/dashboard/admin', label: 'Jobs Management', icon: Briefcase },
  { href: '/dashboard/admin?tab=users', label: 'Users Management', icon: Users },
];

interface Job { _id: string; jobName: string; companyName: string; status: string; createdAt: string; employerId: { name: string; email: string } }
interface User { _id: string; name: string; email: string; role: string; status: string; profession?: string; companyName?: string; createdAt: string }

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'jobs' | 'users'>('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'Admin')) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'Admin') fetchData();
  }, [user, tab]);

  const fetchData = async () => {
    setDataLoading(true);
    try {
      if (tab === 'jobs') {
        const res = await fetch('/api/admin/jobs');
        const data = await res.json();
        setJobs(data.jobs || []);
      } else {
        const res = await fetch('/api/admin/users');
        const data = await res.json();
        setUsers(data.users || []);
      }
    } catch {
      toast.error('Failed to load data.');
    } finally {
      setDataLoading(false);
    }
  };

  const updateJobStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/jobs/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Job ${status === 'Approved' ? 'approved' : 'set to pending'} successfully.`);
      fetchData();
    } catch {
      toast.error('Failed to update job status.');
    }
  };

  const deleteJob = async (id: string) => {
    if (!confirm('Delete this job permanently?')) return;
    try {
      const res = await fetch(`/api/admin/jobs/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Job deleted.');
      fetchData();
    } catch {
      toast.error('Failed to delete job.');
    }
  };

  const updateUserStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error();
      toast.success(`User ${status === 'TemporarilyBanned' ? 'banned' : 'restored'}.`);
      fetchData();
    } catch {
      toast.error('Failed to update user.');
    }
  };

  const deleteUser = async (id: string) => {
    if (!confirm('Delete this user? This cannot be undone.')) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('User deleted.');
      fetchData();
    } catch {
      toast.error('Failed to delete user.');
    }
  };

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      PendingApproval: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      Approved: 'bg-green-100 text-green-700 border-green-200',
      Closed: 'bg-gray-100 text-gray-600 border-gray-200',
      Active: 'bg-green-100 text-green-700 border-green-200',
      TemporarilyBanned: 'bg-red-100 text-red-700 border-red-200',
      Deleted: 'bg-gray-100 text-gray-500 border-gray-200',
    };
    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
        {status.replace(/([A-Z])/g, ' $1').trim()}
      </span>
    );
  };

  if (loading || !user) return null;

  return (
    <DashboardLayout navItems={navItems} title="Admin Dashboard" subtitle="Manage all jobs and users on the platform.">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Jobs</p>
              <p className="text-2xl font-bold text-gray-900">{jobs.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending Approval</p>
              <p className="text-2xl font-bold text-gray-900">{jobs.filter(j => j.status === 'PendingApproval').length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <p className="text-2xl font-bold text-gray-900">{users.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab('jobs')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'jobs' ? 'bg-gray-900 text-white shadow' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          Jobs Management
        </button>
        <button onClick={() => setTab('users')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'users' ? 'bg-gray-900 text-white shadow' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          Users Management
        </button>
      </div>

      {/* Jobs Table */}
      {tab === 'jobs' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">All Jobs</h2>
            <p className="text-sm text-gray-500">Approve or disapprove job listings.</p>
          </div>
          {dataLoading ? (
            <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>No jobs found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Job</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employer</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {jobs.map(job => (
                    <tr key={job._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900 text-sm">{job.jobName}</p>
                        <p className="text-xs text-gray-500">{job.companyName}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm text-gray-700">{job.employerId?.name}</p>
                        <p className="text-xs text-gray-400">{job.employerId?.email}</p>
                      </td>
                      <td className="px-6 py-4">{statusBadge(job.status)}</td>
                      <td className="px-6 py-4 text-xs text-gray-500">{new Date(job.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {job.status !== 'Approved' && (
                            <button onClick={() => updateJobStatus(job._id, 'Approved')}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-100 text-green-700 text-xs font-semibold hover:bg-green-200 transition">
                              <CheckCircle className="w-3.5 h-3.5" /> Approve
                            </button>
                          )}
                          {job.status === 'Approved' && (
                            <button onClick={() => updateJobStatus(job._id, 'PendingApproval')}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-yellow-100 text-yellow-700 text-xs font-semibold hover:bg-yellow-200 transition">
                              <XCircle className="w-3.5 h-3.5" /> Disapprove
                            </button>
                          )}
                          <button onClick={() => deleteJob(job._id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-100 text-red-600 text-xs font-semibold hover:bg-red-200 transition">
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Users Table */}
      {tab === 'users' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">All Users</h2>
            <p className="text-sm text-gray-500">Manage employers and job seekers.</p>
          </div>
          {dataLoading ? (
            <div className="flex items-center justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
          ) : users.length === 0 ? (
            <div className="text-center py-16 text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>No users found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">User</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Role</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Joined</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-gray-900 text-sm">{u.name}</p>
                        <p className="text-xs text-gray-500">{u.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${u.role === 'Employer' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">{statusBadge(u.status)}</td>
                      <td className="px-6 py-4 text-xs text-gray-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {u.status === 'Active' ? (
                            <button onClick={() => updateUserStatus(u._id, 'TemporarilyBanned')}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-yellow-100 text-yellow-700 text-xs font-semibold hover:bg-yellow-200 transition">
                              <Ban className="w-3.5 h-3.5" /> Ban
                            </button>
                          ) : u.status === 'TemporarilyBanned' ? (
                            <button onClick={() => updateUserStatus(u._id, 'Active')}
                              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-100 text-green-700 text-xs font-semibold hover:bg-green-200 transition">
                              <RotateCcw className="w-3.5 h-3.5" /> Restore
                            </button>
                          ) : null}
                          <button onClick={() => deleteUser(u._id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-100 text-red-600 text-xs font-semibold hover:bg-red-200 transition">
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
