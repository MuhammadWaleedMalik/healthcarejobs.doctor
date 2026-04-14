'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Briefcase, PlusCircle, Users, Clock, Loader2, Trash2, CheckCircle, XCircle, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const navItems = [
  { href: '/dashboard/employer', label: 'My Jobs', icon: Briefcase },
  { href: '/dashboard/employer', label: 'Applications', icon: Users },
  { href: '/dashboard/employer', label: 'Post a Job', icon: PlusCircle },
];

interface Application {
  _id: string;
  status: string;
  coverLetter?: string;
  createdAt: string;
  jobId: { _id: string; jobName: string; companyName: string; status: string };
  seekerId: { name: string; email: string; profession?: string; experience?: string; description?: string; phoneNumber?: string };
}

interface Job {
  _id: string;
  jobName: string;
  companyName: string;
  status: string;
  applicationCount?: number;
  createdAt: string;
  salaryDescription: string;
  workingHours: string;
}

const emptyForm = { jobName: '', description: '', workingHours: '', salaryDescription: '', companyName: '', experienceRequired: '', profession: '', location: '' };

export default function EmployerDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'jobs' | 'applications' | 'post' | 'closed'>('jobs');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [postLoading, setPostLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [expandedApp, setExpandedApp] = useState<string | null>(null);

  useEffect(() => {
    if (!loading && (!user || user.role !== 'Employer')) router.push('/employer/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'Employer') fetchData();
  }, [user, tab]);

  const fetchData = async () => {
    setDataLoading(true);
    try {
      if (tab === 'jobs' || tab === 'closed') {
        const res = await fetch('/api/employer/jobs');
        const data = await res.json();
        setJobs(data.jobs || []);
      }
      if (tab === 'applications') {
        const res = await fetch('/api/employer/applications');
        const data = await res.json();
        setApplications(data.applications || []);
      }
    } catch {
      toast.error('Failed to load data.');
    } finally {
      setDataLoading(false);
    }
  };

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.jobName || !form.description || !form.workingHours || !form.salaryDescription || !form.companyName || !form.experienceRequired) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setPostLoading(true);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Failed to post job.'); return; }
      toast.success('Job posted! It is pending admin approval.');
      setForm(emptyForm);
      setTab('jobs');
    } catch { toast.error('Network error.'); }
    finally { setPostLoading(false); }
  };

  const handleDeleteJob = async (id: string) => {
    if (!confirm('Delete this job?')) return;
    try {
      await fetch(`/api/jobs/${id}`, { method: 'DELETE' });
      toast.success('Job deleted.');
      fetchData();
    } catch { toast.error('Failed to delete job.'); }
  };

  const handleAppAction = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Failed.'); return; }
      toast.success(status === 'Accepted' ? '✅ Application accepted! Job is now closed.' : 'Application rejected.');
      fetchData();
    } catch { toast.error('Network error.'); }
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      PendingApproval: 'bg-yellow-100 text-yellow-700',
      Approved: 'bg-green-100 text-green-700',
      Closed: 'bg-gray-100 text-gray-600',
      Pending: 'bg-blue-100 text-blue-700',
      Accepted: 'bg-green-100 text-green-700',
      Rejected: 'bg-red-100 text-red-600',
    };
    return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${map[status] || 'bg-gray-100 text-gray-600'}`}>{status.replace(/([A-Z])/g, ' $1').trim()}</span>;
  };

  if (loading || !user) return null;

  const activeJobs = jobs.filter(j => j.status !== 'Closed');
  const closedJobs = jobs.filter(j => j.status === 'Closed');

  return (
    <DashboardLayout navItems={[
      { href: '/dashboard/employer', label: 'My Jobs', icon: Briefcase },
      { href: '/dashboard/employer', label: 'Applications', icon: Users },
      { href: '/dashboard/employer', label: 'Post New Job', icon: PlusCircle },
      { href: '/dashboard/employer', label: 'Closed Jobs', icon: Clock },
    ]} title="Employer Dashboard" subtitle={`Welcome back, ${user.name}`}>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Active Jobs', value: activeJobs.length, color: 'teal' },
          { label: 'Closed Jobs', value: closedJobs.length, color: 'gray' },
          { label: 'Pending Approval', value: jobs.filter(j => j.status === 'PendingApproval').length, color: 'yellow' },
          { label: 'Applications', value: applications.length, color: 'blue' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['jobs', 'applications', 'post', 'closed'] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === t ? 'bg-gray-900 text-white shadow' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
            {t === 'jobs' ? '📋 My Jobs' : t === 'applications' ? '👥 Applications' : t === 'post' ? '➕ Post New Job' : '📁 Closed Jobs'}
          </button>
        ))}
      </div>

      {/* My Jobs Tab */}
      {tab === 'jobs' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {dataLoading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            : activeJobs.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p className="mb-4">No active jobs yet.</p>
                <button onClick={() => setTab('post')} className="px-5 py-2.5 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700 transition">Post Your First Job</button>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {activeJobs.map(job => (
                  <div key={job._id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-bold text-gray-900">{job.jobName}</h3>
                        <p className="text-sm text-gray-500">{job.companyName} • {job.salaryDescription} • {job.workingHours}</p>
                        <p className="text-xs text-gray-400 mt-1">Posted {new Date(job.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        {statusBadge(job.status)}
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{job.applicationCount || 0} apps</span>
                        <button onClick={() => handleDeleteJob(job._id)} className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}

      {/* Applications Tab */}
      {tab === 'applications' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {dataLoading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            : applications.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p>No applications received yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {applications.map(app => (
                  <div key={app._id} className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <div className="w-9 h-9 bg-teal-100 rounded-full flex items-center justify-center text-teal-700 font-bold text-sm">
                            {app.seekerId.name.charAt(0)}
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{app.seekerId.name}</p>
                            <p className="text-xs text-gray-500">{app.seekerId.email}{app.seekerId.profession ? ` • ${app.seekerId.profession}` : ''}</p>
                          </div>
                        </div>
                        <p className="text-xs text-gray-500 ml-12">For: <strong>{app.jobId?.jobName}</strong> • Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {statusBadge(app.status)}
                        <button onClick={() => setExpandedApp(expandedApp === app._id ? null : app._id)}
                          className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition">
                          {expandedApp === app._id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {expandedApp === app._id && (
                      <div className="mt-4 ml-12 bg-gray-50 rounded-lg p-4 space-y-3">
                        {app.seekerId.experience && <p className="text-sm text-gray-600"><strong>Experience:</strong> {app.seekerId.experience}</p>}
                        {app.seekerId.phoneNumber && <p className="text-sm text-gray-600"><strong>Phone:</strong> {app.seekerId.phoneNumber}</p>}
                        {app.seekerId.description && <p className="text-sm text-gray-600"><strong>Bio:</strong> {app.seekerId.description}</p>}
                        {app.coverLetter && <p className="text-sm text-gray-600"><strong>Cover Letter:</strong> {app.coverLetter}</p>}
                        {app.status === 'Pending' && (
                          <div className="flex gap-2 pt-2">
                            <button onClick={() => handleAppAction(app._id, 'Accepted')}
                              className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition">
                              <CheckCircle className="w-4 h-4" /> Accept
                            </button>
                            <button onClick={() => handleAppAction(app._id, 'Rejected')}
                              className="flex items-center gap-1.5 px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm font-semibold hover:bg-red-200 transition">
                              <XCircle className="w-4 h-4" /> Reject
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
        </div>
      )}

      {/* Post Job Tab */}
      {tab === 'post' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl">
          <h2 className="text-xl font-bold text-gray-900 mb-1">Post a New Job</h2>
          <p className="text-sm text-gray-500 mb-6">Job will be reviewed by admin before going public.</p>
          <form onSubmit={handlePostJob} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title *</label>
                <input value={form.jobName} onChange={e => setForm({ ...form, jobName: e.target.value })} placeholder="e.g. Cardiologist"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Company Name *</label>
                <input value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} placeholder="General Hospital"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Job Description *</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={4} placeholder="Detailed description of the role..."
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Working Hours *</label>
                <input value={form.workingHours} onChange={e => setForm({ ...form, workingHours: e.target.value })} placeholder="Full-time, 40hrs/week"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Salary / Compensation *</label>
                <input value={form.salaryDescription} onChange={e => setForm({ ...form, salaryDescription: e.target.value })} placeholder="$120,000–$180,000/year"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Experience Required *</label>
                <input value={form.experienceRequired} onChange={e => setForm({ ...form, experienceRequired: e.target.value })} placeholder="3+ years"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="New York, NY"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Profession Category</label>
              <select value={form.profession} onChange={e => setForm({ ...form, profession: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white">
                <option value="">Select Category</option>
                <option>Physician / Surgeon</option>
                <option>Nurse Practitioner</option>
                <option>Physician Assistant (PA)</option>
                <option>Allied Health</option>
                <option>Nursing</option>
                <option>CRNA</option>
                <option>Academics / Research</option>
              </select>
            </div>
            <button type="submit" disabled={postLoading}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold transition shadow-md flex items-center justify-center gap-2 disabled:opacity-60">
              {postLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {postLoading ? 'Posting...' : 'Submit Job for Approval'}
            </button>
          </form>
        </div>
      )}

      {/* Closed Jobs Tab */}
      {tab === 'closed' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {dataLoading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            : closedJobs.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <Clock className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p>No closed jobs yet.</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {closedJobs.map(job => (
                  <div key={job._id} className="p-6 opacity-70">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-bold text-gray-700">{job.jobName}</h3>
                        <p className="text-sm text-gray-400">{job.companyName} • Filled on {new Date(job.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className="bg-gray-100 text-gray-600 text-xs font-semibold px-3 py-1 rounded-full">Closed</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}
    </DashboardLayout>
  );
}
