import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Award, Handshake, Users, Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const partners = [
  { name: 'American Medical Association', abbr: 'AMA', desc: 'The nation\'s leading physician organization supporting healthcare excellence.' },
  { name: 'American Nurses Association', abbr: 'ANA', desc: 'Advancing the nursing profession through standards and advocacy.' },
  { name: 'American Urological Association', abbr: 'AUA', desc: 'Promoting urological health and advancing urologic science.' },
  { name: 'American Gastroenterological Association', abbr: 'AGA', desc: 'Leaders in advancing gastroenterology patient care and science.' },
  { name: 'American College of Obstetricians', abbr: 'ACOG', desc: 'Committed to improving women\'s health through education and advocacy.' },
  { name: 'American Osteopathic Association', abbr: 'AOA', desc: 'Representing 145,000+ osteopathic physicians in the United States.' },
  { name: 'American College of Physicians', abbr: 'ACP', desc: 'The largest medical specialty organization promoting internal medicine.' },
  { name: 'American Academy of Family Physicians', abbr: 'AAFP', desc: 'Dedicated to improving the health of patients and communities.' },
];

const benefits = [
  { title: 'Expanded Reach', desc: 'Access our network of over 2 million healthcare professionals seeking career opportunities.', icon: Users },
  { title: 'Credibility Boost', desc: 'Partnership with Health eCareers signals your commitment to excellence in healthcare staffing.', icon: Star },
  { title: 'Co-Marketing Opportunities', desc: 'Joint events, newsletters, and digital campaigns to amplify your brand.', icon: Handshake },
  { title: 'Research Collaboration', desc: 'Access salary benchmarks, market data, and talent trend reports.', icon: Award },
];

export default function PartnersPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-gray-900 via-teal-900 to-teal-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Handshake className="w-4 h-4" /> Strategic Partnerships
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">Our Premier Partners</h1>
            <p className="text-teal-200 text-lg max-w-3xl mx-auto mb-10">
              Health eCareers partners with leading healthcare associations and organizations to deliver unparalleled career resources and opportunities to medical professionals nationwide.
            </p>
            <div className="flex justify-center gap-12">
              {[{ value: '50+', label: 'Partner Organizations' }, { value: '2M+', label: 'Professionals Reached' }, { value: '15+', label: 'Years Connecting' }].map(s => (
                <div key={s.label} className="text-center">
                  <p className="text-3xl font-bold text-white">{s.value}</p>
                  <p className="text-teal-300 text-sm">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner Grid */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Trusted by Leading Associations</h2>
            <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">Our partnerships span across every major medical specialty association, ensuring we have the reach and credibility to serve the entire healthcare ecosystem.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {partners.map((partner) => (
                <div key={partner.abbr} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group cursor-pointer">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                  <div className="text-2xl font-black text-gray-900 mb-1">{partner.abbr}</div>
                  <div className="text-sm font-semibold text-teal-600 mb-2">{partner.name}</div>
                  <p className="text-xs text-gray-500 leading-relaxed">{partner.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Benefits */}
        <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">Benefits of Partnership</h2>
            <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">Joining forces with Health eCareers means gaining access to resources, audiences, and tools that accelerate your mission.</p>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map(b => (
                <div key={b.title} className="flex gap-5 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <b.icon className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{b.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-teal-700 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Become a Partner Organization</h2>
            <p className="text-teal-200 text-lg mb-8">Join our growing network and help us connect healthcare's best talent with the opportunities they deserve.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/about" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-teal-700 rounded-xl font-bold hover:bg-teal-50 transition-all shadow-lg">
                Learn About Us <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="mailto:contact@healthcarejobs.invalid" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all">
                Contact Partnership Team
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
