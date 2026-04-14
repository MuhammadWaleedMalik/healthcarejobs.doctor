'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, User, Loader2, Trash2, CheckCircle, XCircle, Clock } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';

const navItems = [
  { href: '/dashboard/seeker', label: 'My Applications', icon: FileText },
  { href: '/dashboard/seeker', label: 'Edit Profile', icon: User },
];

interface Application {
  _id: string;
  status: string;
  createdAt: string;
  coverLetter?: string;
  jobId: { _id: string; jobName: string; companyName: string; status: string; salaryDescription: string; workingHours: string };
}

export default function SeekerDashboard() {
  const { user, loading, refreshUser } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<'applications' | 'profile'>('applications');
  const [applications, setApplications] = useState<Application[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const [saveLoading, setSaveLoading] = useState(false);
  const [profile, setProfile] = useState({ name: '', phoneNumber: '', description: '', experience: '', profession: '' });

  useEffect(() => {
    if (!loading && (!user || user.role !== 'JobSeeker')) router.push('/login');
  }, [user, loading, router]);

  useEffect(() => {
    if (user?.role === 'JobSeeker') {
      setProfile({
        name: user.name || '',
        phoneNumber: user.phoneNumber || '',
        description: user.description || '',
        experience: user.experience || '',
        profession: user.profession || '',
      });
      if (tab === 'applications') fetchApplications();
    }
  }, [user, tab]);

  const fetchApplications = async () => {
    setDataLoading(true);
    try {
      const res = await fetch('/api/seeker/applications');
      const data = await res.json();
      setApplications(data.applications || []);
    } catch { toast.error('Failed to load applications.'); }
    finally { setDataLoading(false); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Withdraw this application?')) return;
    try {
      const res = await fetch(`/api/applications/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      toast.success('Application withdrawn.');
      fetchApplications();
    } catch { toast.error('Failed to withdraw application.'); }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveLoading(true);
    try {
      const res = await fetch('/api/seeker/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Failed.'); return; }
      toast.success('Profile updated successfully.');
      await refreshUser();
    } catch { toast.error('Network error.'); }
    finally { setSaveLoading(false); }
  };

  const statusBadge = (status: string) => {
    const map: Record<string, { color: string; icon: React.ReactNode }> = {
      Pending: { color: 'bg-blue-100 text-blue-700', icon: <Clock className="w-3 h-3" /> },
      Accepted: { color: 'bg-green-100 text-green-700', icon: <CheckCircle className="w-3 h-3" /> },
      Rejected: { color: 'bg-red-100 text-red-600', icon: <XCircle className="w-3 h-3" /> },
    };
    const s = map[status] || { color: 'bg-gray-100 text-gray-600', icon: null };
    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${s.color}`}>
        {s.icon}{status}
      </span>
    );
  };

  if (loading || !user) return null;

  return (
    <DashboardLayout navItems={navItems} title="Job Seeker Dashboard" subtitle={`Welcome, ${user.name}`}>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'Total Applied', value: applications.length, color: 'bg-blue-100 text-blue-700' },
          { label: 'Accepted', value: applications.filter(a => a.status === 'Accepted').length, color: 'bg-green-100 text-green-700' },
          { label: 'Pending', value: applications.filter(a => a.status === 'Pending').length, color: 'bg-yellow-100 text-yellow-700' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 mb-1">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button onClick={() => setTab('applications')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'applications' ? 'bg-gray-900 text-white shadow' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          📋 My Applications
        </button>
        <button onClick={() => setTab('profile')}
          className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${tab === 'profile' ? 'bg-gray-900 text-white shadow' : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'}`}>
          👤 Edit Profile
        </button>
      </div>

      {/* Applications Tab */}
      {tab === 'applications' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {dataLoading ? <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            : applications.length === 0 ? (
              <div className="text-center py-16 text-gray-400">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p className="mb-4">No applications yet.</p>
                <a href="/job-search" className="px-5 py-2.5 bg-teal-600 text-white rounded-lg text-sm font-semibold hover:bg-teal-700 transition inline-block">
                  Browse Jobs
                </a>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {applications.map(app => (
                  <div key={app._id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900">{app.jobId?.jobName}</h3>
                        <p className="text-sm text-gray-600">{app.jobId?.companyName}</p>
                        <p className="text-xs text-gray-400 mt-1">{app.jobId?.salaryDescription} • {app.jobId?.workingHours}</p>
                        <p className="text-xs text-gray-400">Applied {new Date(app.createdAt).toLocaleDateString()}</p>
                        {app.coverLetter && <p className="text-xs text-gray-500 mt-2 italic line-clamp-2">"{app.coverLetter}"</p>}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {statusBadge(app.status)}
                        {app.status === 'Pending' && (
                          <button onClick={() => handleDelete(app._id)}
                            className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition" title="Withdraw">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      )}

      {/* Profile Tab */}
      {tab === 'profile' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-xl">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Edit Your Profile</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
              <input value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
              <input value={profile.phoneNumber} onChange={e => setProfile({ ...profile, phoneNumber: e.target.value })}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Profession</label>
              <select value={profile.profession} onChange={e => setProfile({ ...profile, profession: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white">
                <option value="">Select...</option>
                <option>Physician / Surgeon</option>
                <option>Nurse Practitioner</option>
                <option>Physician Assistant (PA)</option>
                <option>Allied Health</option>
                <option>Nursing</option>
                <option>CRNA</option>
                <option>Academics / Research</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Experience</label>
              <select value={profile.experience} onChange={e => setProfile({ ...profile, experience: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white">
                <option value="">Select...</option>
                <option>0-1 years</option>
                <option>2-5 years</option>
                <option>6-10 years</option>
                <option>10+ years</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Bio / About</label>
              <textarea value={profile.description} onChange={e => setProfile({ ...profile, description: e.target.value })} rows={4}
                placeholder="Tell employers about yourself, your specialties, and career goals..."
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none" />
            </div>
            <button type="submit" disabled={saveLoading}
              className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold transition shadow-md flex items-center justify-center gap-2 disabled:opacity-60">
              {saveLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {saveLoading ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        </div>
      )}
    </DashboardLayout>
  );
}
