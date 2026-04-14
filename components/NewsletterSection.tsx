'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="bg-gradient-to-r from-teal-700 to-cyan-700 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          Be the First to Know
        </h2>
        <p className="text-base sm:text-lg text-white/90 mb-6">
          Sign up for an account to gain the latest highly specialized and high-paying job postings, salary insights, and researched tips in your inbox.
        </p>
        <form onSubmit={handleSubmit} className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-12 bg-white border-0"
              required
            />
            <Button
              type="submit"
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-12 px-8 shadow-lg whitespace-nowrap"
            >
              Sign Up
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
