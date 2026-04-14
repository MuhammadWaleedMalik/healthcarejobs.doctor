'use client';

import { Suspense, useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Heart, Eye, EyeOff, Loader2, User, Building2 } from 'lucide-react';
import { toast } from 'sonner';

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<'JobSeeker' | 'Employer'>('JobSeeker');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', email: '', password: '', phoneNumber: '',
    profession: '', experience: '', description: '', companyName: '',
  });

  useEffect(() => {
    if (searchParams.get('role') === 'employer') setActiveTab('Employer');
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Name, email, and password are required.'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: activeTab }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Signup failed.'); }
      else {
        toast.success('Account created! Welcome to Health eCareers.');
        if (activeTab === 'Employer') router.push('/dashboard/employer');
        else router.push('/dashboard/seeker');
      }
    } catch { toast.error('Network error. Please try again.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-teal-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-4">
            <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-7 h-7 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">HEALTH <span className="text-teal-600">eCareers</span></span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Your Account</h1>
          <p className="text-gray-600">Join thousands of healthcare professionals.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button onClick={() => setActiveTab('JobSeeker')}
              className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'JobSeeker' ? 'bg-teal-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
              <User className="w-4 h-4" /> Job Seeker
            </button>
            <button onClick={() => setActiveTab('Employer')}
              className={`flex-1 py-4 text-sm font-semibold flex items-center justify-center gap-2 transition-all ${activeTab === 'Employer' ? 'bg-orange-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>
              <Building2 className="w-4 h-4" /> Employer
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name *</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="Dr. Jane Smith"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                <input name="phoneNumber" value={form.phoneNumber} onChange={handleChange} placeholder="+1 (555) 000-0000"
                  className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address *</label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Password *</label>
              <div className="relative">
                <input name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={handleChange} placeholder="Min 6 characters"
                  className="w-full px-3 py-2.5 pr-10 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {activeTab === 'JobSeeker' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Profession</label>
                    <select name="profession" value={form.profession} onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white">
                      <option value="">Select Profession</option>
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
                    <select name="experience" value={form.experience} onChange={handleChange}
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition bg-white">
                      <option value="">Years of Experience</option>
                      <option>0-1 years</option>
                      <option>2-5 years</option>
                      <option>6-10 years</option>
                      <option>10+ years</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Bio / About</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                    placeholder="Brief description of your background and specialties..."
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none" />
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Company / Hospital Name *</label>
                  <input name="companyName" value={form.companyName} onChange={handleChange} placeholder="General Hospital"
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">About Your Organization</label>
                  <textarea name="description" value={form.description} onChange={handleChange} rows={3}
                    placeholder="Tell candidates about your organization, culture, and mission..."
                    className="w-full px-3 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 transition resize-none" />
                </div>
              </>
            )}

            <button type="submit" disabled={loading}
              className={`w-full py-3 rounded-lg text-white font-semibold transition-all shadow-md hover:shadow-lg disabled:opacity-60 flex items-center justify-center gap-2 ${
                activeTab === 'Employer' ? 'bg-orange-600 hover:bg-orange-700' : 'bg-teal-600 hover:bg-teal-700'
              }`}>
              {loading && <Loader2 className="w-5 h-5 animate-spin" />}
              {loading ? 'Creating Account...' : `Create ${activeTab === 'Employer' ? 'Employer' : 'Job Seeker'} Account`}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link href={activeTab === 'Employer' ? '/employer/login' : '/login'} className="text-teal-600 font-semibold hover:underline">Sign In</Link>
            </p>
          </form>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          <Link href="/" className="hover:text-teal-600 transition-colors">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>}>
      <SignupForm />
    </Suspense>
  );
}
