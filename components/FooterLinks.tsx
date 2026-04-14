'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function FooterLinks() {
  return (
    <section className="bg-gray-50 py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
              Healthcare Jobs
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/jobs/browse" className="text-gray-600 hover:text-teal-600">Browse Jobs</Link></li>
              <li><Link href="/jobs/profession" className="text-gray-600 hover:text-teal-600">Healthcare Jobs by Profession</Link></li>
              <li><Link href="/jobs/medicine" className="text-gray-600 hover:text-teal-600">Medicine Jobs by Specialty</Link></li>
              <li><Link href="/jobs/advanced-practice" className="text-gray-600 hover:text-teal-600">Advanced Practice Jobs by Specialty</Link></li>
              <li><Link href="/jobs/nursing" className="text-gray-600 hover:text-teal-600">Nursing Jobs by Specialty</Link></li>
              <li><Link href="/jobs/allied-health" className="text-gray-600 hover:text-teal-600">Allied Health Jobs by Specialty</Link></li>
              <li><Link href="/jobs/locum-tenens" className="text-gray-600 hover:text-teal-600">Locum Tenens</Link></li>
              <li><Link href="/jobs/post-online" className="text-gray-600 hover:text-teal-600">Post Online/Hybrid Practitioner Jobs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
              Healthcare Professionals
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/professionals/job-seeker-login" className="text-gray-600 hover:text-teal-600">Job Seeker Log In</Link></li>
              <li><Link href="/professionals/upload-resume" className="text-gray-600 hover:text-teal-600">Upload a Resume</Link></li>
              <li><Link href="/professionals/job-search" className="text-gray-600 hover:text-teal-600">Job Search Overview</Link></li>
              <li><Link href="/professionals/practice-match" className="text-gray-600 hover:text-teal-600">Practice Match</Link></li>
              <li><Link href="/professionals/physician-surgeon" className="text-gray-600 hover:text-teal-600">Physician / Surgeon</Link></li>
              <li><Link href="/professionals/physician-assistant" className="text-gray-600 hover:text-teal-600">Physician Assistant</Link></li>
              <li><Link href="/professionals/nursing" className="text-gray-600 hover:text-teal-600">Nursing</Link></li>
              <li><Link href="/professionals/nurse-practitioner" className="text-gray-600 hover:text-teal-600">Nurse Practitioner</Link></li>
              <li><Link href="/professionals/crna" className="text-gray-600 hover:text-teal-600">Certified Registered Nurse Anesthetist (CRNA)</Link></li>
              <li><Link href="/professionals/cnm" className="text-gray-600 hover:text-teal-600">Certified Nurse Midwife (CNM)</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
              For Employers
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/employers/post-job" className="text-gray-600 hover:text-teal-600">Post a Job</Link></li>
              <li><Link href="/employers/find-candidates" className="text-gray-600 hover:text-teal-600">Find Candidates</Link></li>
              <li><Link href="/employers/recruiting" className="text-gray-600 hover:text-teal-600">Recruiting</Link></li>
              <li><Link href="/employers/career-fair" className="text-gray-600 hover:text-teal-600">Career Fair</Link></li>
              <li><Link href="/employers/job-board" className="text-gray-600 hover:text-teal-600">Online Job Employers Network</Link></li>
              <li><Link href="/employers/partnerships" className="text-gray-600 hover:text-teal-600">Partnerships</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
              Partners
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/partners/career-center" className="text-gray-600 hover:text-teal-600">Career Center Management</Link></li>
              <li><Link href="/partners/career-fair" className="text-gray-600 hover:text-teal-600">Career Fair Management</Link></li>
              <li><Link href="/partners/content-marketing" className="text-gray-600 hover:text-teal-600">Content Marketing Program</Link></li>
              <li><Link href="/partners/leadership" className="text-gray-600 hover:text-teal-600">Leadership</Link></li>
              <li><Link href="/partners/communities" className="text-gray-600 hover:text-teal-600">Communities & Associations</Link></li>
              <li><Link href="/partners/ecosystem" className="text-gray-600 hover:text-teal-600">Ecosystem Management</Link></li>
              <li><Link href="/partners/members" className="text-gray-600 hover:text-teal-600">Members of Partners</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">
              Health eCareers
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-600 hover:text-teal-600">Mission & Vision</Link></li>
              <li><Link href="/about/contact" className="text-gray-600 hover:text-teal-600">Healthcare Contact Us</Link></li>
              <li><Link href="/help" className="text-gray-600 hover:text-teal-600">Help Center</Link></li>
              <li><Link href="/blog" className="text-gray-600 hover:text-teal-600">Evergreen Health Insights</Link></li>
              <li><Link href="/research" className="text-gray-600 hover:text-teal-600">Jobs and Specialty Research</Link></li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-3 lg:col-span-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between space-y-4 sm:space-y-0">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white fill-white" />
                </div>
                <span className="text-sm font-bold text-gray-900">
                  HEALTH <span className="text-teal-600">eCareers</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-gray-600">
                <Link href="/sitemap" className="hover:text-teal-600">Site Map</Link>
                <Link href="/terms" className="hover:text-teal-600">Terms of Use</Link>
                <Link href="/privacy" className="hover:text-teal-600">Privacy Policy</Link>
                <Link href="/accessibility" className="hover:text-teal-600">Accessibility Statement</Link>
                <Link href="/ccpa" className="hover:text-teal-600">Do Not Sell My Personal Information</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
