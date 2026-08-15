/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Job, 
  JobApplication, 
  EmployerInquiry, 
  TalentPoolSubmission 
} from './types';
import { 
  INITIAL_JOBS, 
  INITIAL_APPLICATIONS, 
  INITIAL_EMPLOYER_INQUIRIES, 
  INITIAL_TALENT_POOL,
  TESTIMONIALS_DATA, 
  BLOG_POSTS, 
  TEAM_MEMBERS, 
  FAQ_DATA, 
  CONTACT_INFO 
} from './data/initialData';

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JobsSection } from './components/JobsSection';
import { EthicalRecruitmentSection } from './components/EthicalRecruitmentSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PartnersSection } from './components/PartnersSection';
import { BlogSection } from './components/BlogSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Modals
import { JobDetailsModal } from './components/JobDetailsModal';
import { JobApplicationModal } from './components/JobApplicationModal';
import { JobShareModal } from './components/JobShareModal';
import { EmployerInquiryModal } from './components/EmployerInquiryModal';
import { QuickTalentModal } from './components/QuickTalentModal';
import { LeadershipModal } from './components/LeadershipModal';
import { AdminPortal } from './components/AdminPortal';

import { 
  MessageSquare, 
  ChevronUp, 
  CheckCircle2
} from 'lucide-react';

export default function App() {
  // Light Alice White Theme by Default
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [activeSection, setActiveSection] = useState('hero');

  // Application Data States (with local persistence)
  const [jobs, setJobs] = useState<Job[]>(() => {
    try {
      const saved = localStorage.getItem('gh_jobs');
      return saved ? JSON.parse(saved) : INITIAL_JOBS;
    } catch (e) {
      console.error("Failed to load jobs from localStorage", e);
      return INITIAL_JOBS;
    }
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    try {
      const saved = localStorage.getItem('gh_applications');
      return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
    } catch (e) {
      console.error("Failed to load applications from localStorage", e);
      return INITIAL_APPLICATIONS;
    }
  });

  const [employerInquiries, setEmployerInquiries] = useState<EmployerInquiry[]>(() => {
    try {
      const saved = localStorage.getItem('gh_employer_inquiries');
      return saved ? JSON.parse(saved) : INITIAL_EMPLOYER_INQUIRIES;
    } catch (e) {
      console.error("Failed to load employer inquiries from localStorage", e);
      return INITIAL_EMPLOYER_INQUIRIES;
    }
  });

  const [talentPool, setTalentPool] = useState<TalentPoolSubmission[]>(() => {
    try {
      const saved = localStorage.getItem('gh_talent_pool');
      return saved ? JSON.parse(saved) : INITIAL_TALENT_POOL;
    } catch (e) {
      console.error("Failed to load talent pool from localStorage", e);
      return INITIAL_TALENT_POOL;
    }
  });

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modals States
  const [detailsJob, setDetailsJob] = useState<Job | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);
  const [shareJob, setShareJob] = useState<Job | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isEmployerOpen, setIsEmployerOpen] = useState(false);
  const [isTalentOpen, setIsTalentOpen] = useState(false);
  const [isLeadershipOpen, setIsLeadershipOpen] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Scroll to Top visibility
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    localStorage.setItem('gh_jobs', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('gh_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('gh_employer_inquiries', JSON.stringify(employerInquiries));
  }, [employerInquiries]);

  useEffect(() => {
    localStorage.setItem('gh_talent_pool', JSON.stringify(talentPool));
  }, [talentPool]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 5000);
  };

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Job Submission Handler
  const handleApplyFromModal = (appData: JobApplication) => {
    setApplications(prev => [appData, ...prev]);
    showToast(`Application submitted for ${appData.jobTitle}! Ref ID: ${appData.id}`);
  };

  // Employer Inquiry Submission
  const handleEmployerInquiry = (inquiry: EmployerInquiry) => {
    setEmployerInquiries(prev => [inquiry, ...prev]);
    showToast(`Quota request received for ${inquiry.companyName}! Our CEO Abbas Funguti will contact you.`);
  };

  // Talent Pool Submission
  const handleTalentSubmission = (talent: TalentPoolSubmission) => {
    setTalentPool(prev => [talent, ...prev]);
    showToast(`Thank you ${talent.fullName}! You are registered in the Golden Hands priority talent pool.`);
  };

  // Job CRUD Handlers for Admin
  const handleAddJob = (newJob: Job) => {
    setJobs(prev => [newJob, ...prev]);
    showToast(`New Job "${newJob.title}" published successfully!`);
  };

  const handleEditJob = (updatedJob: Job) => {
    setJobs(prev => prev.map(j => j.id === updatedJob.id ? updatedJob : j));
    showToast(`Job "${updatedJob.title}" updated successfully!`);
  };

  const handleDeleteJob = (jobId: string) => {
    setJobs(prev => prev.filter(j => j.id !== jobId));
    showToast(`Job listing removed.`);
  };

  const handleUpdateAppStatus = (appId: string, newStatus: JobApplication['status']) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
    showToast(`Application ${appId} status updated to: ${newStatus}`);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-[#C5A059] selection:text-black transition-colors duration-200 bg-white text-black">
      
      {/* Toast Alert Banner */}
      {toastMessage && (
        <div className="fixed top-24 right-4 z-50 max-w-md p-5 rounded-2xl bg-white border-2 border-[#C5A059] shadow-2xl text-black flex items-center gap-4 animate-in slide-in-from-right-5 duration-300">
          <div className="p-2.5 rounded-xl bg-black text-[#C5A059] flex-shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="text-xs sm:text-sm font-black leading-snug uppercase tracking-tight">
            {toastMessage}
          </div>
        </div>
      )}

      {/* Main Navbar */}
      <Navbar
        theme={theme}
        toggleTheme={handleToggleTheme}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        openAdminModal={() => setIsAdminOpen(true)}
        openTalentModal={() => setIsTalentOpen(true)}
        openEmployerModal={() => setIsEmployerOpen(true)}
        openLeadershipModal={() => setIsLeadershipOpen(true)}
      />

      <main>
        {/* 1. Hero Section with Live Quick Search and Hot Jobs Slideshow */}
        <Hero
          theme={theme}
          jobs={jobs}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCountry={selectedCountry}
          setSelectedCountry={setSelectedCountry}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          openTalentModal={() => setIsTalentOpen(true)}
          openEmployerModal={() => setIsEmployerOpen(true)}
          scrollToJobs={() => handleNavigate('jobs')}
          onSelectJob={(job) => setDetailsJob(job)}
          onApplyJob={(job) => setApplyJob(job)}
        />

        {/* 2. Available International & Gulf Jobs Grid with Filters & Pagination */}
        <JobsSection
          jobs={jobs}
          theme={theme}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedCountry={selectedCountry}
          setSelectedCountry={setSelectedCountry}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          onSelectJob={(job) => setDetailsJob(job)}
          onApplyJob={(job) => setApplyJob(job)}
          onShareJob={(job) => setShareJob(job)}
          openTalentModal={() => setIsTalentOpen(true)}
        />

        {/* 3. Ethical Recruitment Charter (20-Yr KAPEA, Zero Exploitation) */}
        <EthicalRecruitmentSection
          theme={theme}
          openTalentModal={() => setIsTalentOpen(true)}
          openEmployerModal={() => setIsEmployerOpen(true)}
        />

        {/* 4. End-to-End Services & Trade Testing */}
        <ServicesSection
          theme={theme}
          openTalentModal={() => setIsTalentOpen(true)}
          openEmployerModal={() => setIsEmployerOpen(true)}
        />

        {/* 5. Testimonials (Employees & Gulf Employers) */}
        <TestimonialsSection
          testimonials={TESTIMONIALS_DATA}
          theme={theme}
          openTalentModal={() => setIsTalentOpen(true)}
        />

        {/* 6. Strategic Partners (Saudi, UAE, Qatar, Kuwait, Europe) */}
        <PartnersSection
          theme={theme}
          openEmployerModal={() => setIsEmployerOpen(true)}
        />

        {/* 7. Knowledge Hub / Blog (GAMCA, Worker Rights, Visa) */}
        <BlogSection
          posts={BLOG_POSTS}
          theme={theme}
        />

        {/* 8. FAQ Section */}
        <FaqSection
          faqs={FAQ_DATA}
          theme={theme}
        />

        {/* 9. Contact & Nairobi CBD Consultation Center (View Park Towers, 26th Floor) */}
        <ContactSection
          theme={theme}
        />
      </main>

      {/* Footer */}
      <Footer
        theme={theme}
        onNavigate={handleNavigate}
        openAdminModal={() => setIsAdminOpen(true)}
        openTalentModal={() => setIsTalentOpen(true)}
        openEmployerModal={() => setIsEmployerOpen(true)}
        openLeadershipModal={() => setIsLeadershipOpen(true)}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll to Top */}
        {showScrollTop && (
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-3.5 rounded-full bg-white text-[#0F172A] border-2 border-slate-300 hover:border-[#0F172A] shadow-xl transition-all"
            title="Back to Top"
            aria-label="Scroll to top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        {/* Direct WhatsApp Hotline */}
        <a
          href={CONTACT_INFO.whatsappDirect}
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-full bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-2xl border-2 border-[#C5A059] flex items-center justify-center transition-all group"
          title="Direct WhatsApp Consultation"
          aria-label="WhatsApp Helpline"
        >
          <MessageSquare className="w-6 h-6 group-hover:scale-110 transition-transform" />
        </a>
      </div>

      {/* MODAL DIALOGS */}
      {/* 1. Job Details Modal */}
      <JobDetailsModal
        job={detailsJob}
        isOpen={!!detailsJob}
        onClose={() => setDetailsJob(null)}
        onApply={(job) => {
          setDetailsJob(null);
          setApplyJob(job);
        }}
        onShare={(job) => {
          setDetailsJob(null);
          setShareJob(job);
        }}
        theme={theme}
      />

      {/* 2. Job Application Form Modal */}
      <JobApplicationModal
        job={applyJob}
        isOpen={!!applyJob}
        onClose={() => setApplyJob(null)}
        onSubmitApplication={handleApplyFromModal}
        theme={theme}
      />

      {/* 3. Job Social Share Modal */}
      <JobShareModal
        job={shareJob}
        isOpen={!!shareJob}
        onClose={() => setShareJob(null)}
        theme={theme}
      />

      {/* 4. Gulf Employer Manpower Quota Modal */}
      <EmployerInquiryModal
        isOpen={isEmployerOpen}
        onClose={() => setIsEmployerOpen(false)}
        onSubmitInquiry={handleEmployerInquiry}
        theme={theme}
      />

      {/* 5. General Talent Pool Registration Modal */}
      <QuickTalentModal
        isOpen={isTalentOpen}
        onClose={() => setIsTalentOpen(false)}
        onSubmitTalent={handleTalentSubmission}
        theme={theme}
      />

      {/* 6. Executive Leadership & Welfare Governance Modal */}
      <LeadershipModal
        isOpen={isLeadershipOpen}
        onClose={() => setIsLeadershipOpen(false)}
        team={TEAM_MEMBERS}
        theme={theme}
      />

      {/* 7. Executive Staff Admin Portal (CRUD & Applications Manager) */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        jobs={jobs}
        onAddJob={handleAddJob}
        onEditJob={handleEditJob}
        onDeleteJob={handleDeleteJob}
        applications={applications}
        onUpdateAppStatus={handleUpdateAppStatus}
        employerInquiries={employerInquiries}
        talentPool={talentPool}
        theme={theme}
      />

    </div>
  );
}
