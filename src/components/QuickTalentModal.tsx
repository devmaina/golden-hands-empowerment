import React, { useState } from 'react';
import { TalentPoolSubmission } from '../types';
import { 
  X, 
  Send, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';

interface QuickTalentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitTalent: (talent: TalentPoolSubmission) => void;
  theme: 'dark' | 'light';
}

export const QuickTalentModal: React.FC<QuickTalentModalProps> = ({
  isOpen,
  onClose,
  onSubmitTalent
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredCountry, setPreferredCountry] = useState('Any Gulf Country');
  const [preferredCategory, setPreferredCategory] = useState('Hospitality');
  const [passportReady, setPassportReady] = useState(true);
  const [experienceYears, setExperienceYears] = useState('2 Years Experience');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submission: TalentPoolSubmission = {
      id: `TP-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName,
      phone,
      email,
      preferredCountry,
      preferredCategory,
      passportReady,
      experienceYears,
      submittedAt: new Date().toISOString().split('T')[0]
    };
    onSubmitTalent(submission);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg my-8 rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#F8FAFC] p-5 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#C5A059]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#0F172A]">
                  Enroll for Future Gulf Opportunities
                </h3>
                <p className="text-xs text-slate-500">
                  Priority notifications for official Gulf interview delegations
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-black hover:bg-slate-200 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#0A0A0A] text-[#C5A059] flex items-center justify-center mx-auto border-2 border-[#C5A059] shadow-md">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-black text-[#0F172A]">
                  Profile Registered!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto mt-1">
                  Thank you <strong>{fullName}</strong>. Your profile is active in our candidate priority database. We will SMS/WhatsApp you as soon as matching interviews are scheduled.
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black transition-all shadow-md"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Full Name (as in National ID) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Victor Mutua"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0712 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. victor@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Skill Category *
                  </label>
                  <select
                    value={preferredCategory}
                    onChange={(e) => setPreferredCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="Hospitality">Hospitality & Banquets</option>
                    <option value="Healthcare">Healthcare & Nursing</option>
                    <option value="Skilled Trades">Skilled Trades (Electrician / Plumber / Welder)</option>
                    <option value="Security">Security & Guarding</option>
                    <option value="Logistics & Drivers">Logistics & Heavy Commercial Drivers</option>
                    <option value="Domestic & Housekeeping">Domestic & Housekeeping</option>
                    <option value="Construction & Engineering">Construction & Site Works</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Preferred Destination *
                  </label>
                  <select
                    value={preferredCountry}
                    onChange={(e) => setPreferredCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="Any Gulf Country">Any Gulf Country (Highest Pay)</option>
                    <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                    <option value="United Arab Emirates">🇦🇪 United Arab Emirates</option>
                    <option value="Qatar">🇶🇦 Qatar</option>
                    <option value="Kuwait">🇰🇼 Kuwait</option>
                    <option value="Bahrain">🇧🇭 Bahrain</option>
                    <option value="Oman">🇴🇲 Oman</option>
                  </select>
                </div>
              </div>

              <div className="pt-1">
                <label className="flex items-center gap-2.5 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={passportReady}
                    onChange={(e) => setPassportReady(e.target.checked)}
                    className="rounded text-[#B8860B] focus:ring-[#C5A059]"
                  />
                  <span className="text-slate-700">
                    I currently hold a valid Kenyan Passport (or am actively applying for one).
                  </span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-black hover:bg-slate-100 border border-slate-200 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-md flex items-center gap-1.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  Enroll Profile (Free)
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
