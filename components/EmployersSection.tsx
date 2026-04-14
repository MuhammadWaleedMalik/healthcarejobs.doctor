'use client';

import Link from 'next/link';
import { Building2 } from 'lucide-react';

const employers = [
  { name: 'Kaiser Permanente', logo: 'KP' },
  { name: 'HCA Healthcare', logo: 'HCA' },
  { name: 'Banner Health', logo: 'BH' },
  { name: 'Cleveland Clinic', logo: 'CC' },
  { name: 'Stanford Health Care', logo: 'SHC' },
  { name: 'Providence Health', logo: 'PH' },
];

export default function EmployersSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="text-teal-600">6,500+</span>{' '}
          <span className="text-gray-900">Employers in Our Network</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
          {employers.map((employer) => (
            <div
              key={employer.name}
              className="bg-white rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="flex flex-col items-center space-y-2">
                <Building2 className="w-12 h-12 text-teal-600 group-hover:text-teal-700 transition-colors" />
                <span className="text-xs text-center text-gray-600 font-medium">
                  {employer.logo}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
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
      </div>
    </section>
  );
}
