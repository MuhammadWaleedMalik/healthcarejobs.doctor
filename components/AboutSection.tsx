'use client';

import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function AboutSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="relative group cursor-pointer">
            <div className="relative aspect-video bg-gradient-to-br from-cyan-400 to-teal-500 rounded-lg overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-teal-900/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-white transition-all group-hover:scale-110">
                  <Play className="w-10 h-10 text-teal-600 ml-1" fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 bg-black/70 text-white px-4 py-2 rounded">
                <div className="flex items-center justify-between text-sm">
                  <span>Join Now</span>
                  <div className="flex items-center space-x-4">
                    <button className="hover:text-teal-400">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="hover:text-teal-400">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              About Health eCareers
            </h2>
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
                Health eCareers exists to assist those who seek to advance their career, by connecting physicians, advanced practitioners, and nurses with meaningful opportunities at premier healthcare organizations who help generate the very rewards and benefits that make the healthcare profession a lucrative, stable, and fulfilling profession and a career choice we all admire.
              </p>
              <p className="leading-relaxed">
                APPLY today, review offered unsolicited career resources including job boards, check, salary insights, and more. Plus access for healthcare recruiters, physicians, and providers. Through the extensive professional library network of healthcare partners, medical communities, hospitals, health systems, and subspecialties, we strive to make the future with one maneuver.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
