'use client';

import { Award } from 'lucide-react';

const partners = [
  { name: 'American Urological Association', abbr: 'AUA' },
  { name: 'American Gastroenterological Association', abbr: 'AGA' },
  { name: 'American Urological Association', abbr: 'AUA' },
  { name: 'American Nurses Association', abbr: 'ANA' },
  { name: 'American College of Obstetricians', abbr: 'ACOG' },
  { name: 'American Osteopathic Association', abbr: 'AOA' },
];

export default function PartnersSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Premier Healthcare Partners Trust Us
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="flex flex-col items-center space-y-3">
                <Award className="w-12 h-12 text-teal-600 group-hover:text-teal-700 transition-colors" />
                <div className="text-center">
                  <div className="text-lg font-bold text-gray-900">{partner.abbr}</div>
                  <div className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {partner.name}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
