'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/context/AuthContext';
import { Building2, Briefcase, PlusCircle, DollarSign, Clock, ChevronRight, Stethoscope } from 'lucide-react';
import { toast } from 'sonner';

interface Job {
  _id: string;
  jobName: string;
  companyName: string;
  salaryDescription: string;
  workingHours: string;
  experienceRequired: string;
  profession?: string;
  location?: string;
  createdAt: string;
}

export default function EmployersPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/jobs').then(r => r.json()).then(d => setJobs(d.jobs || []))
      .catch(() => toast.error('Failed to load jobs.')).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-orange-600 via-orange-700 to-red-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Building2 className="w-4 h-4" /> For Employers
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-4">Find Top Healthcare Talent</h1>
                <p className="text-orange-100 text-lg mb-8">Post jobs, connect with qualified professionals, and build your dream healthcare team.</p>
                {user?.role === 'Employer' ? (
                  <Link href="/dashboard/employer?tab=post"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-xl font-bold hover:bg-orange-50 transition-all shadow-lg">
                    <PlusCircle className="w-5 h-5" /> Post a Job Now
                  </Link>
                ) : (
                  <div className="flex gap-3">
                    <Link href="/employer/login"
                      className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-700 rounded-xl font-bold hover:bg-orange-50 transition-all shadow-lg">
                      Employer Login
                    </Link>
                    <Link href="/signup?role=employer"
                      className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                      Create Account <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                )}
              </div>
              <div className="hidden lg:grid grid-cols-2 gap-4">
                {[
                  { label: 'Active Job Listings', value: jobs.length.toString(), icon: Briefcase },
                  { label: 'Healthcare Specialties', value: '25+', icon: Stethoscope },
                  { label: 'Avg. Time to Hire', value: '14 Days', icon: Clock },
                  { label: 'Network Partners', value: '50+', icon: Building2 },
                ].map(stat => (
                  <div key={stat.label} className="bg-white/10 backdrop-blur rounded-xl p-5 border border-white/20">
                    <stat.icon className="w-6 h-6 text-orange-200 mb-2" />
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-orange-200 text-sm">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Use Us */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Why Health eCareers?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: 'Targeted Reach', desc: 'Connect with specialty-specific candidates — physicians, nurses, PAs, and allied health professionals.', color: 'teal' },
                { title: 'Fast Approvals', desc: 'Our admin team reviews and approves your postings quickly, typically within 24 hours.', color: 'blue' },
                { title: 'Qualified Applicants', desc: 'All seekers have verified healthcare backgrounds and experience levels matching your needs.', color: 'orange' },
              ].map(item => (
                <div key={item.title} className="relative bg-gray-50 rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-all">
                  <div className={`w-2 h-16 absolute left-0 top-8 rounded-r-full bg-${item.color}-500`} />
                  <h3 className="text-xl font-bold text-gray-900 mb-3 pl-4">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed pl-4">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Current Listings */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Current Job Listings</h2>
              <Link href="/job-search" className="text-teal-600 text-sm font-semibold hover:underline flex items-center gap-1">
                View All Jobs <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {loading ? (
              <div className="flex justify-center py-12"><div className="w-8 h-8 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
            ) : jobs.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-2xl text-gray-400">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>No job listings available. Be the first to post!</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {jobs.slice(0, 6).map(job => (
                  <div key={job._id} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                    <h3 className="font-bold text-gray-900 mb-1">{job.jobName}</h3>
                    <p className="text-teal-600 text-sm font-medium mb-3">{job.companyName}</p>
                    <div className="space-y-1.5 text-xs text-gray-500 mb-4">
                      <div className="flex items-center gap-2"><DollarSign className="w-3.5 h-3.5 text-green-500" />{job.salaryDescription}</div>
                      <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-blue-500" />{job.workingHours}</div>
                    </div>
                    <Link href={`/job-search`} className="block text-center py-2 border border-teal-200 text-teal-700 rounded-lg text-sm font-semibold hover:bg-teal-50 transition">
                      View & Apply
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
