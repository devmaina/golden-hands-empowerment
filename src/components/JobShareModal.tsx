import React, { useState } from 'react';
import { Job } from '../types';
import { 
  X, 
  Share2, 
  Check, 
  Copy, 
  MessageSquare, 
  Twitter, 
  Facebook, 
  Mail
} from 'lucide-react';

interface JobShareModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  theme: 'dark' | 'light';
}

export const JobShareModal: React.FC<JobShareModalProps> = ({
  job,
  isOpen,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !job) return null;

  const currentUrl = window.location.href.split('#')[0] + `#job-${job.id}`;
  const shareText = `🌟 Overseas Job Opportunity with Golden Hands Empowerment Ltd (Kenya)!
📋 Position: ${job.title}
📍 Location: ${job.city}, ${job.country} ${job.flag}
💰 Salary: ${job.salary} (${job.salaryKES})
🏠 Free Accommodation, Medical Insurance & Visa Provided!
✅ 20-Year KAPEA Licensed Agency.
Apply here: ${currentUrl}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const shareToTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      `Job Opening: ${job.title} in ${job.country} ${job.flag} - ${job.salary}. Free Visa & Housing via Golden Hands Empowerment Ltd:`
    )}&url=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank');
  };

  const shareToFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`;
    window.open(url, '_blank');
  };

  const shareToEmail = () => {
    const subject = encodeURIComponent(`Job Vacancy: ${job.title} in ${job.country} - Golden Hands Empowerment`);
    const body = encodeURIComponent(shareText);
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white text-[#0F172A] p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#C5A059]">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-[#0F172A]">
                Share Job Opportunity
              </h3>
              <p className="text-xs text-slate-500">
                Help a fellow Kenyan find verified overseas work
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-500 hover:text-black hover:bg-slate-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Job Card Preview */}
        <div className="my-4 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{job.flag}</span>
            <div>
              <h4 className="font-black text-sm text-[#0F172A]">{job.title}</h4>
              <p className="text-xs text-slate-500 font-medium">{job.city}, {job.country}</p>
            </div>
          </div>
          <div className="mt-2.5 text-xs font-bold text-[#B8860B]">
            {job.salary} • {job.salaryKES}
          </div>
        </div>

        {/* Quick Social Buttons */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {/* WhatsApp Primary */}
          <button
            onClick={shareToWhatsApp}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0A0A0A] hover:bg-black text-[#C5A059] font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp
          </button>

          {/* Twitter / X */}
          <button
            onClick={shareToTwitter}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-200 transition-all"
          >
            <Twitter className="w-4 h-4" />
            X / Twitter
          </button>

          {/* Facebook */}
          <button
            onClick={shareToFacebook}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-200 transition-all"
          >
            <Facebook className="w-4 h-4" />
            Facebook
          </button>

          {/* Email */}
          <button
            onClick={shareToEmail}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider border border-slate-200 transition-all"
          >
            <Mail className="w-4 h-4" />
            Email
          </button>
        </div>

        {/* Copy Direct Link */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Or Copy Direct Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-300 bg-[#F8FAFC] text-slate-800 font-mono truncate focus:outline-none"
            />
            <button
              onClick={handleCopyLink}
              className="px-4 py-2 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black transition-colors flex items-center gap-1.5 flex-shrink-0 shadow-sm"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="mt-5 pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-black hover:bg-slate-100 border border-slate-200 transition-colors"
          >
            Cancel / Back
          </button>
        </div>
      </div>
    </div>
  );
};
