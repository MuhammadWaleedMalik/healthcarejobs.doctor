import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import EmployersSection from '@/components/EmployersSection';
import JobCategoriesSection from '@/components/JobCategoriesSection';
import PartnersSection from '@/components/PartnersSection';
import ResumeUploadSection from '@/components/ResumeUploadSection';
import AboutSection from '@/components/AboutSection';
import NewsletterSection from '@/components/NewsletterSection';
import FooterLinks from '@/components/FooterLinks';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <EmployersSection />
        <JobCategoriesSection />
        <PartnersSection />
        <ResumeUploadSection />
        <AboutSection />
        <NewsletterSection />
        <FooterLinks />
      </main>
      <Footer />
    </div>
  );
}
