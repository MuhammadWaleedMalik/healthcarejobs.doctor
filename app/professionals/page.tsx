'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Building2, User, Award, Briefcase, Stethoscope } from 'lucide-react';
import { toast } from 'sonner';

interface Employer { _id: string; name: string; email: string; companyName?: string; description?: string; profession?: string }
interface Seeker { _id: string; name: string; email: string; description?: string; profession?: string; experience?: string }

export default function ProfessionalsPage() {
  const [employers, setEmployers] = useState<Employer[]>([]);
  const [seekers, setSeekers] = useState<Seeker[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/professionals').then(r => r.json()).then(d => {
      setEmployers(d.employers || []);
      setSeekers(d.seekers || []);
    }).catch(() => toast.error('Failed to load professionals.')).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-700 via-teal-700 to-teal-900 py-16 text-white text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Stethoscope className="w-4 h-4" /> Healthcare Network
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">Healthcare Professionals</h1>
            <p className="text-blue-200 text-lg max-w-2xl mx-auto">Explore our growing network of healthcare employers and talented job seekers across the nation.</p>
            <div className="flex justify-center gap-8 mt-8">
              <div className="text-center">
                <p className="text-3xl font-bold">{employers.length}</p>
                <p className="text-blue-200 text-sm">Organizations</p>
              </div>
              <div className="w-px bg-white/20" />
              <div className="text-center">
                <p className="text-3xl font-bold">{seekers.length}</p>
                <p className="text-blue-200 text-sm">Job Seekers</p>
              </div>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="flex justify-center py-24"><div className="w-10 h-10 border-4 border-teal-500 border-t-transparent rounded-full animate-spin" /></div>
        ) : (
          <>
            {/* Employers Section */}
            <section className="py-16 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Healthcare Organizations</h2>
                    <p className="text-gray-500 text-sm">Hospitals, clinics, and healthcare employers seeking talent.</p>
                  </div>
                </div>

                {employers.length === 0 ? (
                  <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-2xl">
                    <Building2 className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No organizations listed yet.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {employers.map(emp => (
                      <div key={emp._id} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-all duration-200 group">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                            {emp.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-bold text-gray-900 group-hover:text-teal-600 transition-colors truncate">{emp.name}</h3>
                            {emp.companyName && <p className="text-sm text-orange-600 font-medium truncate">{emp.companyName}</p>}
                          </div>
                        </div>
                        {emp.description && <p className="text-sm text-gray-600 line-clamp-3 mb-3">{emp.description}</p>}
                        {emp.profession && (
                          <span className="inline-block px-3 py-1 bg-orange-100 text-orange-700 text-xs font-semibold rounded-full">{emp.profession}</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* Divider */}
            <div className="h-2 bg-gradient-to-r from-teal-500 via-blue-500 to-teal-500" />

            {/* Job Seekers Section */}
            <section className="py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3 mb-10">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <User className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">Healthcare Professionals</h2>
                    <p className="text-gray-500 text-sm">Physicians, nurses, and allied health professionals actively seeking opportunities.</p>
                  </div>
                </div>

                {seekers.length === 0 ? (
                  <div className="text-center py-12 text-gray-400 bg-white rounded-2xl">
                    <User className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No job seekers listed yet.</p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {seekers.map(seeker => (
                      <div key={seeker._id} className="bg-white rounded-2xl p-5 border border-gray-100 hover:shadow-md transition-all duration-200 group text-center">
                        <div className="w-14 h-14 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                          {seeker.name.charAt(0)}
                        </div>
                        <h3 className="font-bold text-gray-900 group-hover:text-teal-600 transition-colors text-sm">{seeker.name}</h3>
                        {seeker.profession && <p className="text-teal-600 text-xs font-medium mt-1">{seeker.profession}</p>}
                        {seeker.experience && <p className="text-gray-400 text-xs mt-0.5">{seeker.experience}</p>}
                        {seeker.description && <p className="text-xs text-gray-500 mt-3 line-clamp-2">{seeker.description}</p>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
