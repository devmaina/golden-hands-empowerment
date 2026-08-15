import React, { useState } from 'react';
import { Job } from '../types';
import { 
  Briefcase, 
  MapPin, 
  Share2, 
  Send, 
  Eye, 
  Home, 
  Plane, 
  ShieldCheck, 
  HeartPulse, 
  Sparkles, 
  Flame, 
  Filter,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface JobsSectionProps {
  jobs: Job[];
  theme: 'dark' | 'light';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCountry: string;
  setSelectedCountry: (country: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onSelectJob: (job: Job) => void;
  onApplyJob: (job: Job) => void;
  onShareJob: (job: Job) => void;
  openTalentModal: () => void;
}

export const JobsSection: React.FC<JobsSectionProps> = ({
  jobs,
  theme,
  searchQuery,
  setSearchQuery,
  selectedCountry,
  setSelectedCountry,
  selectedCategory,
  setSelectedCategory,
  onSelectJob,
  onApplyJob,
  onShareJob,
  openTalentModal
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const countries = [
    { name: 'All', label: 'All Destinations', flag: '🌍' },
    { name: 'Saudi Arabia', label: 'Saudi Arabia', flag: '🇸🇦', currency: 'SAR' },
    { name: 'United Arab Emirates', label: 'UAE (Dubai / Abu Dhabi)', flag: '🇦🇪', currency: 'AED' },
    { name: 'Qatar', label: 'Qatar', flag: '🇶🇦', currency: 'QAR' },
    { name: 'Kuwait', label: 'Kuwait', flag: '🇰🇼', currency: 'KWD' },
    { name: 'Bahrain', label: 'Bahrain', flag: '🇧🇭', currency: 'BHD' },
    { name: 'Oman', label: 'Oman', flag: '🇴🇲', currency: 'OMR' },
    { name: 'United Kingdom', label: 'United Kingdom', flag: '🇬🇧', currency: 'GBP' },
    { name: 'Poland (EU Corridor)', label: 'Poland / EU', flag: '🇵🇱', currency: 'PLN' },
  ];

  const categories = [
    'All',
    'Hospitality',
    'Healthcare',
    'Skilled Trades',
    'Security',
    'Domestic & Housekeeping',
    'Logistics & Drivers',
    'Construction & Engineering'
  ];

  // Filter Jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesCountry = selectedCountry === 'All' || job.country === selectedCountry;
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.city.toLowerCase().includes(query) ||
      job.country.toLowerCase().includes(query) ||
      job.category.toLowerCase().includes(query) ||
      job.description.toLowerCase().includes(query);

    return matchesCountry && matchesCategory && matchesQuery;
  });

  // Calculate Pagination
  const totalPages = Math.ceil(filteredJobs.length / itemsPerPage) || 1;
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedJobs = filteredJobs.slice(
    (safeCurrentPage - 1) * itemsPerPage,
    safeCurrentPage * itemsPerPage
  );

  const handleCountryChange = (c: string) => {
    setSelectedCountry(c);
    setCurrentPage(1);
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  return (
    <section id="jobs" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
              Verified Overseas Vacancies
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
              Available <span className="text-[#C5A059]">Gulf Opportunities</span>
            </h2>
            <p className="text-sm sm:text-base mt-2 max-w-2xl text-gray-800 font-medium">
              Vetted bilateral vacancies with tax-free salaries, free housing, and medical coverage.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={openTalentModal}
              className="px-6 py-3 rounded-full text-[11px] font-black uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black transition-all flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4" />
              Join Talent Pool
            </button>
          </div>
        </div>

        {/* Destination Filter Tabs */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {countries.map((c) => (
            <button
              key={c.name}
              onClick={() => handleCountryChange(c.name)}
              className={`px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest whitespace-nowrap transition-all border-2 flex items-center gap-2.5 ${
                selectedCountry === c.name
                  ? 'bg-black text-[#C5A059] border-black shadow-xl'
                  : 'bg-white border-gray-100 text-black hover:border-[#C5A059]'
              }`}
            >
              <span className="text-lg">{c.flag}</span>
              <span>{c.label}</span>
            </button>
          ))}
        </div>

        {/* Category Pills & Search Summary */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 p-5 rounded-3xl border-2 border-gray-50 bg-white">
          <div className="flex items-center gap-2 overflow-x-auto text-xs py-1">
            <Filter className="w-4 h-4 text-[#C5A059] mr-2 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-black text-[#C5A059]'
                    : 'text-gray-500 hover:text-black hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest px-2">
            Showing <span className="text-black">{paginatedJobs.length}</span> / <span className="text-[#C5A059]">{filteredJobs.length}</span> positions
          </div>
        </div>

        {/* Jobs Grid */}
        {paginatedJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {paginatedJobs.map((job) => (
              <div
                key={job.id}
                id={`job-${job.id}`}
                className="group relative rounded-3xl border-2 border-gray-50 bg-white hover:border-[#C5A059] hover:shadow-2xl transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-sm"
              >
                {/* Top Image Thumbnail */}
                {job.imageUrl ? (
                  <div className="relative h-48 w-full overflow-hidden bg-gray-50">
                    <img
                      src={job.imageUrl}
                      alt={job.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-[#C5A059]/30 text-[10px] font-black text-white uppercase tracking-widest">
                      <span>{job.flag}</span>
                      <span>{job.country}</span>
                    </div>
                    {job.urgent && (
                      <span className="absolute top-4 right-4 px-3 py-1.5 rounded-full text-[9px] font-black uppercase bg-[#C5A059] text-black border border-[#C5A059] flex items-center gap-1 shadow-xl">
                        <Flame className="w-3 h-3" /> URGENT
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="h-2 w-full bg-black" />
                )}

                <div className="p-6 space-y-5">
                  {/* Category & Location Badges */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-[10px] flex items-center gap-1.5 text-gray-500 font-black uppercase tracking-widest">
                      <MapPin className="w-4 h-4 text-[#C5A059]" />
                      <span>{job.city}</span>
                    </div>

                    <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-gray-100 text-black">
                      {job.category}
                    </span>
                  </div>

                  {/* Job Title */}
                  <div>
                    <h3 className="text-xl font-black text-black line-clamp-2 group-hover:text-[#C5A059] transition-colors leading-tight uppercase tracking-tight">
                      {job.title}
                    </h3>
                  </div>

                  {/* Salary Box */}
                  <div className="p-4 rounded-2xl border-2 border-gray-50 bg-white">
                    <div className="text-[9px] uppercase font-black text-gray-400 tracking-widest">
                      Monthly Tax-Free Pay
                    </div>
                    <div className="text-lg font-black text-black flex items-baseline justify-between gap-2 mt-1">
                      <span>{job.salary}</span>
                      <span className="text-xs font-black text-[#C5A059]">{job.salaryKES}</span>
                    </div>
                  </div>

                  {/* Perks Checklist */}
                  <div className="grid grid-cols-2 gap-3 text-[10px] font-black uppercase tracking-widest">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Home className="w-4 h-4 text-[#C5A059]" />
                      <span className="truncate">{job.accommodation}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <HeartPulse className="w-4 h-4 text-[#C5A059]" />
                      <span className="truncate">Medical</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Plane className="w-4 h-4 text-[#C5A059]" />
                      <span className="truncate">Air Ticket</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                      <span className="truncate">Free Visa</span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-5 border-t border-gray-50 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onShareJob(job)}
                    className="p-2.5 rounded-full border-2 border-gray-100 hover:border-black text-gray-400 hover:text-black transition-all"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-3 flex-1 justify-end">
                    <button
                      onClick={() => onSelectJob(job)}
                      className="px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest border-2 border-black text-black hover:bg-black hover:text-white transition-all"
                    >
                      Details
                    </button>

                    <button
                      onClick={() => onApplyJob(job)}
                      className="px-6 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black shadow-lg transition-all"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6 rounded-3xl border-2 border-dashed border-gray-200 bg-white max-w-2xl mx-auto space-y-6">
            <Briefcase className="w-12 h-12 text-[#C5A059] mx-auto" />
            <h3 className="text-xl font-black text-black uppercase tracking-wide">
              No matching positions found
            </h3>
            <p className="text-sm text-gray-500 font-bold">
              Submit your resume to our priority talent pool to be notified of new openings.
            </p>
            <button
              onClick={openTalentModal}
              className="px-8 py-3.5 rounded-full text-[11px] font-black uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black shadow-xl"
            >
              Submit to Talent Pool
            </button>
          </div>
        )}


        {/* Pagination Bar to Reduce Long Page */}
        {filteredJobs.length > itemsPerPage && (
          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 p-6 rounded-3xl bg-white border-2 border-gray-50 shadow-lg">
            <div className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Page <span className="text-black">{safeCurrentPage}</span> / <span className="text-black">{totalPages}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  const el = document.getElementById('jobs');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                disabled={safeCurrentPage === 1}
                className="px-4 py-2 rounded-full border-2 border-gray-100 bg-white text-[10px] font-black uppercase tracking-widest text-black hover:border-black disabled:opacity-30 disabled:pointer-events-none flex items-center gap-2 transition-all"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  onClick={() => {
                    setCurrentPage(pg);
                    const el = document.getElementById('jobs');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-10 h-10 rounded-full text-[10px] font-black uppercase transition-all ${
                    safeCurrentPage === pg
                      ? 'bg-black text-[#C5A059] shadow-xl'
                      : 'bg-white border-2 border-gray-50 text-black hover:border-black'
                  }`}
                >
                  {pg}
                </button>
              ))}

              <button
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  const el = document.getElementById('jobs');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                disabled={safeCurrentPage === totalPages}
                className="px-4 py-2 rounded-full border-2 border-gray-100 bg-white text-[10px] font-black uppercase tracking-widest text-black hover:border-black disabled:opacity-30 disabled:pointer-events-none flex items-center gap-2 transition-all"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}


      </div>
    </section>
  );
};
