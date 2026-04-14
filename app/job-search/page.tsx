'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { toast } from 'sonner';
import { Search, MapPin, Clock, DollarSign, Briefcase, Loader2, Building2, ChevronRight } from 'lucide-react';

interface Job {
  _id: string;
  jobName: string;
  description: string;
  companyName: string;
  salaryDescription: string;
  workingHours: string;
  experienceRequired: string;
  profession?: string;
  location?: string;
  createdAt: string;
  employerId: { name: string; companyName: string };
}

export default function JobSearchPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filtered, setFiltered] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [professionFilter, setProfessionFilter] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [applyLoading, setApplyLoading] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);

  useEffect(() => {
    fetch('/api/jobs').then(r => r.json()).then(d => {
      setJobs(d.jobs || []);
      setFiltered(d.jobs || []);
    }).catch(() => toast.error('Failed to load jobs.')).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = jobs;
    if (search) result = result.filter(j => j.jobName.toLowerCase().includes(search.toLowerCase()) || j.companyName.toLowerCase().includes(search.toLowerCase()));
    if (professionFilter) result = result.filter(j => j.profession === professionFilter);
    setFiltered(result);
  }, [search, professionFilter, jobs]);

  const handleApply = async () => {
    if (!user) { toast.error('Please log in to apply.'); return; }
    if (user.role !== 'JobSeeker') { toast.error('Only job seekers can apply.'); return; }
    if (!selectedJob) return;

    setApplyLoading(true);
    try {
      const res = await fetch(`/api/jobs/${selectedJob._id}/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coverLetter }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error || 'Failed to apply.'); return; }
      toast.success('Application submitted successfully! Check your dashboard.');
      setShowApplyModal(false);
      setCoverLetter('');
      setSelectedJob(null);
    } catch { toast.error('Network error.'); }
    finally { setApplyLoading(false); }
  };

  return (
    <>
      <Header />
      <main>
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-teal-700 to-teal-900 py-16 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Find Your Next Healthcare Role</h1>
            <p className="text-teal-200 text-lg mb-10 max-w-2xl mx-auto">Browse {jobs.length} approved healthcare positions from top organizations.</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-3xl mx-auto">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search job title or company..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-lg" />
              </div>
              <select value={professionFilter} onChange={e => setProfessionFilter(e.target.value)}
                className="px-4 py-4 rounded-xl text-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-lg bg-white min-w-48">
                <option value="">All Professions</option>
                <option>Physician / Surgeon</option>
                <option>Nurse Practitioner</option>
                <option>Physician Assistant (PA)</option>
                <option>Allied Health</option>
                <option>Nursing</option>
                <option>CRNA</option>
                <option>Academics / Research</option>
              </select>
            </div>
          </div>
        </section>

        {/* Jobs Listing */}
        <section className="py-12 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">{filtered.length} Jobs Found</h2>
              {(search || professionFilter) && (
                <button onClick={() => { setSearch(''); setProfessionFilter(''); }} className="text-sm text-teal-600 hover:underline">Clear filters</button>
              )}
            </div>

            {loading ? (
              <div className="flex justify-center py-24"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-24 text-gray-400 bg-white rounded-2xl">
                <Briefcase className="w-14 h-14 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-medium">No jobs match your search.</p>
                <p className="text-sm mt-2">Try different keywords or clear filters.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map(job => (
                  <div key={job._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col">
                    <div className="flex items-start gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-gray-900 leading-tight">{job.jobName}</h3>
                        <p className="text-sm text-teal-600 font-medium">{job.companyName}</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 line-clamp-3 mb-4 flex-1">{job.description}</p>

                    <div className="space-y-2 mb-5 text-xs text-gray-500">
                      <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5 text-green-500" />{job.salaryDescription}</div>
                      <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-blue-500" />{job.workingHours}</div>
                      <div className="flex items-center gap-2"><Briefcase className="w-3.5 h-3.5 text-purple-500" />{job.experienceRequired} experience</div>
                      {job.location && <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-red-400" />{job.location}</div>}
                    </div>

                    {job.profession && (
                      <span className="inline-block px-3 py-1 bg-teal-50 text-teal-700 text-xs font-semibold rounded-full mb-4">{job.profession}</span>
                    )}

                    <button
                      onClick={() => {
                        if (!user) { toast.error('Please log in to apply.'); return; }
                        if (user.role !== 'JobSeeker') { toast.error('Only job seekers can apply to jobs.'); return; }
                        setSelectedJob(job);
                        setShowApplyModal(true);
                      }}
                      className="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2"
                    >
                      Apply Now <ChevronRight className="w-4 h-4" />
                    </button>
                    <p className="text-center text-xs text-gray-400 mt-2">{new Date(job.createdAt).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Apply Modal */}
      {showApplyModal && selectedJob && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Apply for {selectedJob.jobName}</h2>
              <p className="text-sm text-gray-500 mt-0.5">{selectedJob.companyName}</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Cover Letter (Optional)</label>
                <textarea value={coverLetter} onChange={e => setCoverLetter(e.target.value)} rows={5}
                  placeholder="Tell the employer why you're a great fit for this role..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 transition resize-none" />
              </div>
              <div className="flex gap-3">
                <button onClick={handleApply} disabled={applyLoading}
                  className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-lg font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60">
                  {applyLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {applyLoading ? 'Submitting...' : 'Submit Application'}
                </button>
                <button onClick={() => { setShowApplyModal(false); setCoverLetter(''); }}
                  className="px-5 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-semibold transition">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
