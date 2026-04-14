'use client';

import { Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ResumeUploadSection() {
  return (
    <section className="bg-gradient-to-r from-teal-600 to-cyan-600 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-2">
            One resume upload, endless job opportunities!
          </h2>
          <p className="text-base sm:text-lg mb-6 opacity-90">
            Simply put yourself in front of premier healthcare recruiters.
          </p>
          <Button
            size="lg"
            className="bg-white text-teal-600 hover:bg-gray-100 font-semibold shadow-lg"
          >
            <Upload className="w-5 h-5 mr-2" />
            Upload Your Resume
          </Button>
        </div>
      </div>
    </section>
  );
}
