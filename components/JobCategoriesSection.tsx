'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';

const professions = [
  'Academics / Research',
  'Allied Health',
  'Certified Nurse Midwife',
  'Certified Registered Nurse Anesthetist (CRNA)',
  'Nurse Practitioner',
  'Nursing',
  'Physician Assistant (PA)',
  'Physician / Surgeon',
];

const specialties = [
  'Cardiology',
  'Dermatology',
  'Family Medicine',
  'Obstetrics, Gynecology & Women\'s Health',
  'Orthopedic Surgery',
  'Urology',
];

export default function JobCategoriesSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Link
            href="/employers"
            className="text-teal-600 hover:text-teal-700 font-semibold inline-flex items-center transition-colors"
          >
            See All Employers
            <svg
              className="w-4 h-4 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>

        <div className="bg-blue-50 rounded-lg p-8 mb-12">
          <p className="text-center text-gray-700 text-lg">
            Looking to post a job?{' '}
            <Link href="/post-job" className="text-teal-600 hover:text-teal-700 font-semibold underline">
              Visit the Health eCareers employer site.
            </Link>
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Jobs by Profession
            </h3>
            <ul className="space-y-3">
              {professions.map((profession) => (
                <li key={profession}>
                  <Link
                    href={`/jobs/profession/${profession.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-700 hover:text-teal-600 transition-colors text-sm"
                  >
                    {profession}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Jobs by Specialty
            </h3>
            <ul className="space-y-3">
              {specialties.map((specialty) => (
                <li key={specialty}>
                  <Link
                    href={`/jobs/specialty/${specialty.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-gray-700 hover:text-teal-600 transition-colors text-sm"
                  >
                    {specialty}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-gray-200 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
              Jobs by Location
            </h3>
            <div className="flex justify-center">
              <div className="relative w-full max-w-xs">
                <svg viewBox="0 0 960 600" className="w-full h-auto">
                  <path
                    d="M150,100 L800,100 L800,500 L150,500 Z"
                    fill="#E0F2FE"
                    stroke="#0891B2"
                    strokeWidth="2"
                  />
                  <circle cx="200" cy="150" r="8" fill="#0891B2" />
                  <circle cx="350" cy="200" r="8" fill="#0891B2" />
                  <circle cx="500" cy="180" r="8" fill="#0891B2" />
                  <circle cx="650" cy="220" r="8" fill="#0891B2" />
                  <circle cx="300" cy="300" r="8" fill="#0891B2" />
                  <circle cx="450" cy="350" r="8" fill="#0891B2" />
                  <circle cx="600" cy="320" r="8" fill="#0891B2" />
                  <circle cx="250" cy="400" r="8" fill="#0891B2" />
                  <circle cx="550" cy="450" r="8" fill="#0891B2" />
                  <circle cx="700" cy="380" r="8" fill="#0891B2" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-teal-600 opacity-30" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
