import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Heart, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] flex items-center justify-center bg-gradient-to-b from-blue-50 to-white">
        <div className="text-center max-w-md px-4">
          <div className="w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Heart className="w-12 h-12 text-teal-600" />
          </div>
          <h1 className="text-6xl font-black text-teal-600 mb-4">404</h1>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Page Not Found</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">The page you're looking for doesn't exist or has been moved. Let us help you find the right path.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-teal-600 text-white rounded-xl font-semibold hover:bg-teal-700 transition-all shadow-md">
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
            <Link href="/job-search" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-teal-200 text-teal-700 rounded-xl font-semibold hover:bg-teal-50 transition-all">
              <Search className="w-4 h-4" /> Search Jobs
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
