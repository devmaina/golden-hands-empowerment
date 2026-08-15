import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Search, 
  MapPin, 
  Briefcase, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles, 
  Globe2, 
  Building2, 
  Award, 
  Flame, 
  ChevronRight, 
  ChevronLeft, 
  Home, 
  Plane, 
  Send, 
  Eye, 
  Pause, 
  Play,
  HeartHandshake
} from 'lucide-react';
import { Job } from '../types';
import { COMPANY_METRICS } from '../data/initialData';

interface HeroProps {
  theme: 'dark' | 'light';
  jobs: Job[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCountry: string;
  setSelectedCountry: (country: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  openTalentModal: () => void;
  openEmployerModal: () => void;
  scrollToJobs: () => void;
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
}

export const Hero: React.FC<HeroProps> = ({
  theme,
  jobs,
  searchQuery,
  setSearchQuery,
  selectedCountry,
  setSelectedCountry,
  selectedCategory,
  setSelectedCategory,
  openTalentModal,
  openEmployerModal,
  scrollToJobs,
  onSelectJob,
  onApplyJob
}) => {
  // Filter for hot/urgent jobs for the slideshow
  const hotJobs = jobs.filter(j => j.urgent || j.featured).length > 0
    ? jobs.filter(j => j.urgent || j.featured)
    : jobs;

  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play slideshow every 4.5 seconds sliding left to right
  useEffect(() => {
    if (!isAutoPlaying || hotJobs.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % hotJobs.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isAutoPlaying, hotJobs.length]);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prev) => (prev + 1) % hotJobs.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prev) => (prev - 1 + hotJobs.length) % hotJobs.length);
  };

  const currentJob = hotJobs[currentSlideIndex] || hotJobs[0];

  const deploymentCorridors = [
    { name: 'Saudi Arabia', flag: '🇸🇦', code: 'SA', tag: 'NEOM & Riyadh' },
    { name: 'United Arab Emirates', flag: '🇦🇪', code: 'AE', tag: 'Dubai & Abu Dhabi' },
    { name: 'Qatar', flag: '🇶🇦', code: 'QA', tag: 'Doha Healthcare' },
    { name: 'Kuwait', flag: '🇰🇼', code: 'KW', tag: 'Logistics & Fleet' },
    { name: 'Bahrain', flag: '🇧🇭', code: 'BH', tag: 'Hospitality & Retail' },
    { name: 'Oman', flag: '🇴🇲', code: 'OM', tag: 'Engineering' },
    { name: 'United Kingdom', flag: '🇬🇧', code: 'GB', tag: 'NHS & Health' },
    { name: 'Poland (EU Corridor)', flag: '🇵🇱', code: 'PL', tag: 'EU Logistics' },
  ];

  return (
    <section id="hero" className="relative pt-24 sm:pt-28 pb-16 overflow-hidden bg-white text-black">
      {/* Background Graphic & Unsplash Skyline Texture with Crisp Light Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=80"
          alt="International and Gulf skyline"
          className="w-full h-full object-cover object-center opacity-5 filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        {/* Soft White Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/90 to-white" />
        {/* Gold Glow Accents */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[140px] bg-[#C5A059]/10" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow Tag & Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-6">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full shadow-sm">
            <Award className="w-3.5 h-3.5 text-[#C5A059]" />
            20 Years of Excellence • KAPEA & NEA Licensed
          </span>

          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-black border border-black text-[#C5A059] text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-full shadow-lg">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            Zero Exploitation Guarantee
          </span>
        </div>

        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black leading-tight tracking-tighter mb-6 text-black">
            Connecting Kenya to <span className="text-[#C5A059]">Global</span> Careers
          </h1>

          <p className="text-gray-900 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed font-bold">
            Honest and reliable overseas career empowerment facilitation. Licensed by KAPEA. We partner with verified employers across Saudi Arabia, UAE, Qatar, and Europe.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <button
              onClick={scrollToJobs}
              className="px-8 py-4 rounded-full font-black text-xs sm:text-sm uppercase tracking-widest bg-black text-[#C5A059] hover:bg-[#C5A059] hover:text-black border-2 border-black shadow-xl transition-all flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              Explore Vacancies
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={openTalentModal}
              className="px-8 py-4 rounded-full font-black text-xs sm:text-sm uppercase tracking-widest transition-all border-2 border-[#C5A059] text-black bg-white hover:bg-[#FFFBF0] flex items-center gap-2 shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              Enroll Free
            </button>
          </div>
        </div>

        {/* DUAL SPOTLIGHT ROW: HOT AVAILABLE JOBS SLIDESHOW + CANDIDATE ENROLLMENT CARD */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          
          {/* 1. Hot Available Jobs Slideshow (Sliding Left to Right with Unsplash Photos) */}
          <div 
            className="lg:col-span-7 bg-white border-2 border-gray-100 hover:border-[#C5A059] rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative shadow-2xl overflow-hidden group transition-all"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            {/* Header of Slideshow Box */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
                <div className="flex items-center gap-3">
                  <span className="p-2 rounded-xl bg-black text-[#C5A059]">
                    <Flame className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-xs font-black text-black uppercase tracking-widest">
                      Hot Available Jobs
                    </h3>
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                      Verified Vacancies ({currentSlideIndex + 1} of {hotJobs.length})
                    </div>
                  </div>
                </div>

                {/* Slideshow Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                    className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-black transition-colors"
                  >
                    {isAutoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 text-[#C5A059]" />}
                  </button>

                  <button
                    onClick={handlePrevSlide}
                    className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-black border border-gray-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    onClick={handleNextSlide}
                    className="p-2 rounded-full bg-gray-50 hover:bg-gray-100 text-black border border-gray-200 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Active Hot Job Slide Content */}
              {currentJob && (
                <div className="transition-all duration-300">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6">
                    {/* Unsplash Thumbnail */}
                    {currentJob.imageUrl ? (
                      <img
                        src={currentJob.imageUrl}
                        alt={currentJob.title}
                        className="w-full sm:w-40 h-32 rounded-2xl object-cover border border-gray-100 flex-shrink-0 shadow-lg"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full sm:w-40 h-32 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-4xl flex-shrink-0">
                        {currentJob.flag}
                      </div>
                    )}

                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-lg">{currentJob.flag}</span>
                        <span className="text-xs font-black text-[#C5A059] uppercase tracking-widest">
                          {currentJob.country}
                        </span>
                        <span className="text-gray-300">•</span>
                        <span className="text-xs text-gray-500 font-bold">
                          {currentJob.city}
                        </span>
                        {currentJob.urgent && (
                          <span className="px-2.5 py-1 rounded-full text-[9px] font-black uppercase bg-black text-[#C5A059] border border-[#C5A059] flex items-center gap-1">
                            <Flame className="w-3 h-3" /> URGENT
                          </span>
                        )}
                      </div>

                      <h4 className="text-xl sm:text-2xl font-black text-black leading-tight">
                        {currentJob.title}
                      </h4>

                      <div className="text-xs text-gray-700 flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-[#C5A059]" />
                        <span className="truncate font-bold uppercase tracking-tight">{currentJob.employerName}</span>
                      </div>
                    </div>
                  </div>

                  {/* Salary and Key Highlights Box */}
                  <div className="p-5 rounded-2xl bg-gray-50 border border-gray-100 space-y-3 mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Monthly Tax-Free Salary</div>
                        <div className="text-xl sm:text-2xl font-black text-black">
                          {currentJob.salary} <span className="text-xs font-bold text-[#C5A059]">({currentJob.salaryKES})</span>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Positions Open</div>
                        <div className="text-lg font-black text-black">
                          {currentJob.positionsOpen} Vacancies
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-3 border-t border-gray-200 text-[11px] text-gray-700 font-bold uppercase tracking-tighter">
                      <div className="flex items-center gap-1.5">
                        <Home className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span className="truncate">{currentJob.accommodation}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Plane className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span className="truncate">{currentJob.airTicket}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span className="truncate">{currentJob.visaStatus}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 font-medium leading-relaxed mb-6">
                    {currentJob.description}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Actions of Slideshow Card */}
            <div>
              {/* Slide Indicator Dots */}
              <div className="flex items-center justify-center gap-2 mb-6">
                {hotJobs.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      currentSlideIndex === idx ? 'w-8 bg-black' : 'w-2 bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                <button
                  onClick={() => currentJob && onSelectJob(currentJob)}
                  className="px-5 py-2.5 rounded-full text-xs font-black text-black bg-white hover:bg-gray-50 border-2 border-black flex items-center gap-2 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </button>

                <button
                  onClick={() => currentJob && onApplyJob(currentJob)}
                  className="px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-widest bg-black text-[#C5A059] hover:bg-[#C5A059] hover:text-black border-2 border-black shadow-lg flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Apply Now
                </button>
              </div>
            </div>
          </div>

          {/* 2. Priority Candidate Enrollment Card (Clean Gold & Black Card with Unsplash background accent) */}
          <div className="lg:col-span-5 bg-black border-2 border-[#C5A059] p-8 sm:p-10 rounded-3xl flex flex-col justify-between text-white shadow-2xl relative overflow-hidden">
            {/* Subtle luxury ambient texture */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-gray-900 border border-[#C5A059]">
                  <Sparkles className="w-6 h-6 text-[#C5A059]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-black leading-tight text-[#C5A059] uppercase tracking-wide">
                  Enroll for Priority Hiring
                </h3>
              </div>
              <p className="text-sm text-gray-400 font-bold leading-relaxed mb-8 uppercase tracking-tighter">
                Join 18,500+ Professionals Placed Worldwide.
              </p>

              <div className="space-y-4">
                <div className="bg-gray-900 border border-white/5 p-4 rounded-2xl text-xs">
                  <div className="font-black text-white flex items-center justify-between mb-1 uppercase tracking-widest">
                    <span>Verified Contracts</span>
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  </div>
                  <p className="text-[11px] text-gray-500 font-bold leading-snug">
                    Wage protection via Musaned & Qiwa electronic deposits.
                  </p>
                </div>

                <div className="bg-gray-900 border border-white/5 p-4 rounded-2xl text-xs">
                  <div className="font-black text-white flex items-center justify-between mb-1 uppercase tracking-widest">
                    <span>Full Sponsorship</span>
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  </div>
                  <p className="text-[11px] text-gray-500 font-bold leading-snug">
                    Visa, Air Ticket, and Medical Insurance covered.
                  </p>
                </div>

                <div className="bg-gray-900 border border-white/5 p-4 rounded-2xl text-xs">
                  <div className="font-black text-white flex items-center justify-between mb-1 uppercase tracking-widest">
                    <span>Welfare Support</span>
                    <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                  </div>
                  <p className="text-[11px] text-gray-500 font-bold leading-snug">
                    Dedicated support in Riyadh, Dubai & Doha.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={openTalentModal}
              className="relative z-10 w-full bg-[#C5A059] hover:bg-white text-black py-4 rounded-2xl font-black text-xs uppercase tracking-widest mt-8 transition-all shadow-2xl flex items-center justify-center gap-2 border-2 border-[#C5A059]"
            >
              <Sparkles className="w-5 h-5" />
              Enroll Free
            </button>
          </div>
        </div>

        {/* Live Search & Quick Filter Component Box */}
        <div className="max-w-5xl mx-auto rounded-3xl p-6 sm:p-8 border-2 border-gray-100 bg-white shadow-2xl transition-all">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            {/* Keyword Input */}
            <div className="md:col-span-5 relative">
              <Search className="w-5 h-5 text-[#C5A059] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Job title or keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border border-gray-200 text-black placeholder-gray-400 focus:outline-none focus:border-[#C5A059] font-bold"
              />
            </div>

            {/* Destination Country Filter */}
            <div className="md:col-span-4 relative">
              <MapPin className="w-5 h-5 text-[#C5A059] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="w-full pl-12 pr-8 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border border-gray-200 text-black appearance-none cursor-pointer focus:outline-none focus:border-[#C5A059] font-bold"
              >
                <option value="All">All Destinations</option>
                <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                <option value="United Arab Emirates">🇦🇪 United Arab Emirates</option>
                <option value="Qatar">🇶🇦 Qatar</option>
                <option value="Kuwait">🇰🇼 Kuwait</option>
                <option value="Bahrain">🇧🇭 Bahrain</option>
                <option value="Oman">🇴🇲 Oman</option>
                <option value="United Kingdom">🇬🇧 United Kingdom</option>
                <option value="Poland (EU Corridor)">🇵🇱 Poland / EU</option>
              </select>
            </div>

            {/* Search Trigger Button */}
            <div className="md:col-span-3">
              <button
                onClick={scrollToJobs}
                className="w-full py-3.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-widest bg-black text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all flex items-center justify-center gap-2 shadow-xl border-2 border-black"
              >
                <Search className="w-4 h-4" />
                Find Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Company Metric Numbers Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-10">
          {[
            { value: COMPANY_METRICS.yearsInOperation, label: 'Years Experience', sub: 'Licensed & Compliant' },
            { value: COMPANY_METRICS.workersDeployed, label: 'Kenyans Deployed', sub: 'Verified Contracts' },
            { value: COMPANY_METRICS.partnerCompanies, label: 'Global Partners', sub: 'Verified Employers' },
            { value: '0%', label: 'Exploitation', sub: 'Strict Welfare Policy' }
          ].map((m, i) => (
            <div key={i} className="p-6 rounded-3xl border-2 border-gray-50 bg-white shadow-xl text-center hover:border-[#C5A059] transition-all">
              <div className="text-3xl sm:text-4xl font-black text-black">
                {m.value}
              </div>
              <div className="text-[10px] uppercase font-black tracking-widest text-black mt-2">
                {m.label}
              </div>
              <div className="text-[9px] text-[#C5A059] font-black uppercase tracking-tighter mt-1">{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
