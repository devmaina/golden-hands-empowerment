import React, { useState } from 'react';
import { Job } from '../types';
import { 
  X, 
  MapPin, 
  ShieldCheck, 
  Home, 
  Plane, 
  HeartPulse, 
  Share2, 
  Send, 
  CheckCircle2, 
  Building2, 
  MessageSquare
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface JobDetailsModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onApply: (job: Job) => void;
  onShare: (job: Job) => void;
  theme: 'dark' | 'light';
}

export const JobDetailsModal: React.FC<JobDetailsModalProps> = ({
  job,
  isOpen,
  onClose,
  onApply,
  onShare
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'requirements' | 'welfare' | 'transparency'>('overview');

  if (!isOpen || !job) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="w-full max-w-3xl my-8 rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl overflow-hidden"
      >
        {/* Modal Top Header Banner */}
        <div className="bg-[#F8FAFC] p-6 border-b border-slate-200">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-2xl">{job.flag}</span>
                <span className="px-2.5 py-0.5 rounded text-xs font-black uppercase bg-[#0A0A0A] text-[#C5A059]">
                  {job.category}
                </span>
                <span className="px-2.5 py-0.5 rounded text-xs font-bold bg-white text-slate-700 border border-slate-200">
                  {job.positionsOpen} Vacancies Open
                </span>
                {job.urgent && (
                  <span className="px-2 py-0.5 rounded text-[10px] font-black uppercase bg-[#0A0A0A] text-[#C5A059] border border-[#C5A059]/40">
                    Hot Vacancy
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-[#0F172A]">
                {job.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5 font-medium">
                <Building2 className="w-3.5 h-3.5 text-[#B8860B]" />
                {job.employerName}
                <span className="text-slate-300">•</span>
                <MapPin className="w-3.5 h-3.5 text-[#B8860B]" />
                {job.city}, {job.country}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-black hover:bg-slate-200 transition-colors flex-shrink-0"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Salary High-Impact Bar */}
          <div className="mt-4 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Official Monthly Salary
              </div>
              <div className="text-xl sm:text-2xl font-black text-[#0F172A] flex items-baseline gap-2">
                <span>{job.salary}</span>
                <span className="text-xs font-bold text-[#B8860B]">({job.salaryKES})</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onShare(job)}
                className="px-3 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 flex items-center gap-1.5 transition-all"
              >
                <Share2 className="w-3.5 h-3.5 text-[#B8860B]" />
                Share
              </button>

              <button
                onClick={() => {
                  onClose();
                  onApply(job);
                }}
                className="px-5 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-md flex items-center gap-1.5 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                Apply for Position
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white overflow-x-auto text-xs font-bold uppercase tracking-wider">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-4 py-3 border-b-2 transition-all flex-shrink-0 ${
              activeTab === 'overview'
                ? 'border-[#0A0A0A] text-[#0F172A] bg-[#F8FAFC]'
                : 'border-transparent text-slate-500 hover:text-black'
            }`}
          >
            Overview & Scope
          </button>
          <button
            onClick={() => setActiveTab('requirements')}
            className={`px-4 py-3 border-b-2 transition-all flex-shrink-0 ${
              activeTab === 'requirements'
                ? 'border-[#0A0A0A] text-[#0F172A] bg-[#F8FAFC]'
                : 'border-transparent text-slate-500 hover:text-black'
            }`}
          >
            Candidate Requirements
          </button>
          <button
            onClick={() => setActiveTab('welfare')}
            className={`px-4 py-3 border-b-2 transition-all flex-shrink-0 ${
              activeTab === 'welfare'
                ? 'border-[#0A0A0A] text-[#0F172A] bg-[#F8FAFC]'
                : 'border-transparent text-slate-500 hover:text-black'
            }`}
          >
            Housing & Benefits
          </button>
          <button
            onClick={() => setActiveTab('transparency')}
            className={`px-4 py-3 border-b-2 transition-all flex-shrink-0 ${
              activeTab === 'transparency'
                ? 'border-[#0A0A0A] text-[#0F172A] bg-[#F8FAFC]'
                : 'border-transparent text-slate-500 hover:text-black'
            }`}
          >
            Visa & Protection Rules
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 max-h-[55vh] overflow-y-auto space-y-6">
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] mb-2">
                  Job Description
                </h4>
                <p className="text-sm leading-relaxed text-slate-700">
                  {job.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] mb-2.5">
                  Key Responsibilities
                </h4>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#B8860B] flex-shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Spec Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-200">
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Contract Length</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-1">{job.contractDuration}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Working Hours</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-1">{job.workingHours}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Experience</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-1">{job.experienceRequired}</div>
                </div>
                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200">
                  <div className="text-[10px] uppercase font-bold text-slate-500">Education Level</div>
                  <div className="text-xs font-bold text-[#0F172A] mt-1">{job.educationRequired}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'requirements' && (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] mb-2.5">
                  Qualifications & Skills Checklist
                </h4>
                <ul className="space-y-2.5">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <div className="p-1 rounded bg-[#F8FAFC] text-[#B8860B] mt-0.5 border border-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      </div>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2 text-xs">
                <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                  Documentation Required for Final Deployment:
                </div>
                <p className="text-slate-600 leading-relaxed">
                  • Valid Kenyan Passport (Minimum 8 months validity).<br />
                  • DCI Police Clearance (Certificate of Good Conduct).<br />
                  • 4 Passport-size photos with white background.<br />
                  • Academic / Trade Test certificates (e.g. NITA / Nursing Council / Driving License).<br />
                  • Official GAMCA Medical Certificate (Fit status).
                </p>
              </div>
            </div>
          )}

          {activeTab === 'welfare' && (
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] mb-2">
                Employer Provided Benefits (Standard 2-Year Contract)
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#B8860B]">
                    <Home className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Accommodation</div>
                    <div className="text-xs text-slate-500">{job.accommodation}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#B8860B]">
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Medical Insurance</div>
                    <div className="text-xs text-slate-500">{job.medicalInsurance}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#B8860B]">
                    <Plane className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Airfare / Flight Ticket</div>
                    <div className="text-xs text-slate-500">{job.airTicket}</div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-white border border-slate-200 text-[#B8860B]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Employment Visa</div>
                    <div className="text-xs text-slate-500">{job.visaStatus}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mt-3">
                <h5 className="text-xs font-bold text-[#B8860B]">Additional Package Perks:</h5>
                <ul className="space-y-1.5">
                  {job.benefits.map((b, i) => (
                    <li key={i} className="text-xs text-slate-700 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B8860B]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'transparency' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                <div className="font-bold text-[#0F172A] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                  Zero Exploitation & Wage Protection Policy
                </div>
                <p className="text-slate-600 text-xs leading-relaxed">
                  Golden Hands Empowerment Ltd is a 20-year registered member of the <strong>Kenya Association of Private Employment Agencies (KAPEA)</strong> and licensed under the <strong>National Employment Authority (NEA)</strong>. We guarantee:
                </p>
                <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                  <li>Zero monthly deductions from your basic salary once deployed.</li>
                  <li>Direct bank transfer under the Gulf Wage Protection System.</li>
                  <li>Stationed Kenyan Welfare Officers in Riyadh, Dubai, and Doha for continuous dispute resolution.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2 text-xs">
                <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                  Medical & Statutory Requirements:
                </div>
                <p className="text-slate-600">
                  • <strong>GAMCA (Wafid) Medical:</strong> {job.medicalGamcaFee}. Payable directly to the accredited clinic in Nairobi. Golden Hands assists with official online booking.<br />
                  • <strong>Commission / Processing:</strong> {job.commissionNotice}.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="p-4 sm:p-6 bg-[#F8FAFC] border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <a
            href={`https://wa.me/254700394595?text=Hello%2C%20I%20have%20a%20question%20about%20the%20${encodeURIComponent(job.title)}%20position%20in%20${encodeURIComponent(job.country)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#0F172A] hover:text-[#B8860B] flex items-center gap-1.5"
          >
            <MessageSquare className="w-4 h-4 text-[#B8860B]" />
            Inquire on WhatsApp Desk
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:text-black hover:bg-slate-200 border border-slate-300 transition-colors"
            >
              Back to Listings
            </button>
            <button
              onClick={() => {
                onClose();
                onApply(job);
              }}
              className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-md flex items-center gap-1.5 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              Apply Now (Free)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
