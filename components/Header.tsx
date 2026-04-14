'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Heart, Menu, X, LayoutDashboard, LogOut, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/context/AuthContext';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout, loading } = useAuth();
  const router = useRouter();

  const getDashboardLink = () => {
    if (!user) return '/login';
    if (user.role === 'Admin') return '/dashboard/admin';
    if (user.role === 'Employer') return '/dashboard/employer';
    return '/dashboard/seeker';
  };

  const handlePostJob = () => {
    if (!user) {
      router.push('/employer/login');
    } else if (user.role === 'Employer') {
      router.push('/dashboard/employer?tab=post');
    } else {
      router.push('/employer/login');
    }
  };

  const navLinks = [
    { href: '/job-search', label: 'Job Search' },
    { href: '/professionals', label: 'Professionals' },
    { href: '/employers', label: 'Employers' },
    { href: '/partners', label: 'Partners' },
    { href: '/about', label: 'About' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-teal-600 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-white fill-white" />
              </div>
              <span className="text-base sm:text-xl font-bold text-gray-900">
                HEALTH <span className="text-teal-600">eCareers</span>
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-gray-700 hover:text-teal-600 transition-colors font-medium"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth Links */}
          <div className="hidden xl:flex items-center space-x-3 text-xs">
            {loading ? (
              <div className="w-32 h-4 bg-gray-200 animate-pulse rounded" />
            ) : user ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className="flex items-center gap-1.5 text-teal-600 hover:text-teal-700 transition-colors font-medium"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  {user.name.split(' ')[0]}'s Dashboard
                </Link>
                <span className="text-gray-300">|</span>
                {user.role === 'Employer' && (
                  <>
                    <button
                      onClick={handlePostJob}
                      className="text-orange-600 hover:text-orange-700 transition-colors font-medium"
                    >
                      Post a Job
                    </button>
                    <span className="text-gray-300">|</span>
                  </>
                )}
                <button
                  onClick={logout}
                  className="flex items-center gap-1 text-red-500 hover:text-red-600 transition-colors font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/employer/login" className="text-gray-700 hover:text-teal-600 transition-colors">
                  Employer Log In
                </Link>
                <span className="text-gray-300">|</span>
                <button
                  onClick={handlePostJob}
                  className="text-orange-600 hover:text-orange-700 transition-colors font-medium"
                >
                  Post a Job
                </button>
                <span className="text-gray-300">|</span>
                <Link href="/login" className="text-teal-600 hover:text-teal-700 transition-colors">
                  Job Seeker Log In
                </Link>
                <span className="text-gray-300">|</span>
                <Link href="/signup" className="text-teal-600 hover:text-teal-700 transition-colors font-medium">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-8">
                <div className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-gray-700 hover:text-teal-600 transition-colors font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="border-t pt-6 flex flex-col space-y-3">
                  {user ? (
                    <>
                      <Link
                        href={getDashboardLink()}
                        className="flex items-center gap-2 text-teal-600 font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        <LayoutDashboard className="w-4 h-4" />
                        My Dashboard
                      </Link>
                      {user.role === 'Employer' && (
                        <button
                          onClick={() => { handlePostJob(); setIsOpen(false); }}
                          className="text-left text-orange-600 font-medium"
                        >
                          Post a Job
                        </button>
                      )}
                      <button
                        onClick={() => { logout(); setIsOpen(false); }}
                        className="flex items-center gap-2 text-red-500 font-medium"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/employer/login"
                        className="text-gray-700 hover:text-teal-600 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Employer Log In
                      </Link>
                      <button
                        onClick={() => { handlePostJob(); setIsOpen(false); }}
                        className="text-left text-orange-600 hover:text-orange-700 transition-colors font-medium"
                      >
                        Post a Job
                      </button>
                      <Link
                        href="/login"
                        className="text-teal-600 hover:text-teal-700 transition-colors"
                        onClick={() => setIsOpen(false)}
                      >
                        Job Seeker Log In
                      </Link>
                      <Link
                        href="/signup"
                        className="text-teal-600 hover:text-teal-700 transition-colors font-medium"
                        onClick={() => setIsOpen(false)}
                      >
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
