import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { Heart, Target, Users, Award, Shield, ArrowRight, CheckCircle } from 'lucide-react';

const stats = [
  { value: '150K+', label: 'Healthcare Professionals', icon: Users },
  { value: '8,000+', label: 'Employers Nationwide', icon: Award },
  { value: '15+', label: 'Years of Service', icon: Shield },
  { value: '50+', label: 'Partner Associations', icon: Heart },
];

const values = [
  { title: 'Excellence in Care', desc: 'We believe healthcare professionals deserve the best opportunities. Our platform is built to match exceptional talent with organizations where they can thrive.' },
  { title: 'Trust & Transparency', desc: 'Every job posting is reviewed and approved by our admin team. Seekers can apply with confidence, and employers can trust the quality of candidates.' },
  { title: 'Inclusive Community', desc: 'From physicians to allied health professionals, our platform serves every corner of the healthcare ecosystem — regardless of specialty or location.' },
];

const team = [
  { name: 'Dr. Sarah Mitchell', role: 'CEO & Co-Founder', specialty: 'Former Cardiologist turned healthcare innovator.' },
  { name: 'James Holloway', role: 'CTO', specialty: 'Healthcare technology platform architect.' },
  { name: 'Dr. Maria Gonzalez', role: 'Head of Partnerships', specialty: 'Connects associations with our talent network.' },
  { name: 'Alex Chen', role: 'Director of Operations', specialty: 'Ensures seamless experiences for all users.' },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-teal-700 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <Heart className="w-4 h-4 fill-current" /> Our Story
                </div>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6">About Health eCareers</h1>
                <p className="text-teal-100 text-lg leading-relaxed mb-8">
                  Health eCareers was founded with a singular mission: to connect the brightest minds in healthcare with the opportunities that allow them to make the greatest impact on patient lives.
                </p>
                <Link href="/job-search" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all shadow-lg">
                  Explore Opportunities <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {stats.map(s => (
                  <div key={s.label} className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all">
                    <s.icon className="w-8 h-8 text-teal-300 mx-auto mb-3" />
                    <p className="text-3xl font-black text-white">{s.value}</p>
                    <p className="text-teal-200 text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                  <Target className="w-4 h-4" /> Our Mission
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Connecting Healthcare's Best Talent With Exceptional Opportunities</h2>
                <div className="space-y-4 text-gray-600">
                  <p className="leading-relaxed">Health eCareers exists to assist those who seek to advance their career, by connecting physicians, advanced practitioners, and nurses with meaningful opportunities at premier healthcare organizations.</p>
                  <p className="leading-relaxed">We help generate the rewards and benefits that make the healthcare profession a lucrative, stable, and fulfilling career — a profession we all admire and depend upon.</p>
                </div>
                <div className="mt-8 space-y-3">
                  {['Free job search for all healthcare professionals', 'Admin-verified, quality-controlled job postings', 'Role-based access ensuring fair, transparent hiring', 'Nation-wide coverage across all specialties'].map(item => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-teal-500 to-blue-600 rounded-2xl p-8 text-white shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">APPLY today</h3>
                  <p className="text-teal-100 mb-6 leading-relaxed">Review unsolicited career resources including job boards, salary insights, and more. Access for healthcare recruiters, physicians, and providers.</p>
                  <p className="text-teal-100 leading-relaxed">Through our extensive professional library network of healthcare partners, medical communities, hospitals, health systems, and subspecialties, we strive to make the future with one maneuver.</p>
                  <div className="mt-8">
                    <Link href="/signup" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all">
                      Join Free <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Our Core Values</h2>
            <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">These principles guide every decision we make and every feature we build.</p>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <div key={v.title} className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${i === 0 ? 'bg-teal-100' : i === 1 ? 'bg-blue-100' : 'bg-orange-100'}`}>
                    <span className={`text-lg font-black ${i === 0 ? 'text-teal-600' : i === 1 ? 'text-blue-600' : 'text-orange-600'}`}>{i + 1}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Our Leadership Team</h2>
            <p className="text-gray-500 text-center mb-12">Healthcare professionals and technology experts united by a common vision.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map(member => (
                <div key={member.name} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 text-center hover:shadow-md transition-all group">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                    {member.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-teal-600 text-sm font-semibold mb-2">{member.role}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{member.specialty}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-gradient-to-br from-teal-700 to-blue-800 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <Heart className="w-12 h-12 text-teal-300 mx-auto mb-4 fill-current" />
            <h2 className="text-3xl font-bold mb-4">Ready to Join Health eCareers?</h2>
            <p className="text-teal-200 text-lg mb-8">Whether you're a healthcare professional seeking your next opportunity or an employer looking for exceptional talent — we're here for you.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all shadow-lg">
                Create Your Account <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/job-search" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                Browse Jobs
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
