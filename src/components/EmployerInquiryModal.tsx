import React, { useState } from 'react';
import { EmployerInquiry } from '../types';
import { 
  X, 
  Building2, 
  Send, 
  CheckCircle2, 
  ShieldCheck
} from 'lucide-react';

interface EmployerInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitInquiry: (inquiry: EmployerInquiry) => void;
  theme: 'dark' | 'light';
}

export const EmployerInquiryModal: React.FC<EmployerInquiryModalProps> = ({
  isOpen,
  onClose,
  onSubmitInquiry
}) => {
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [designation, setDesignation] = useState('HR Director / Manpower Manager');
  const [country, setCountry] = useState('Saudi Arabia');
  const [city, setCity] = useState('Riyadh');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState('Construction & Engineering');
  const [workersNeeded, setWorkersNeeded] = useState<number>(25);
  const [targetDeploymentMonth, setTargetDeploymentMonth] = useState('Within 30 Days (Urgent)');
  const [rolesDescription, setRolesDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newInquiry: EmployerInquiry = {
      id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      companyName,
      contactPerson,
      designation,
      country,
      city,
      email,
      phone,
      sector,
      workersNeeded,
      targetDeploymentMonth,
      rolesDescription,
      createdAt: new Date().toISOString().split('T')[0]
    };
    onSubmitInquiry(newInquiry);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl my-8 rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#F8FAFC] p-5 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#C5A059]">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#0F172A]">
                  Gulf Employer Manpower Request Desk
                </h3>
                <p className="text-xs text-slate-500">
                  Hire Vetted, Skilled & Disciplined Kenyan Professionals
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

        {/* Modal Body */}
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#0A0A0A] text-[#C5A059] flex items-center justify-center mx-auto border-2 border-[#C5A059] shadow-md">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <h3 className="text-xl font-black text-[#0F172A]">
                  Manpower Request Received!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-2 leading-relaxed">
                  Thank you <strong>{contactPerson}</strong> from <strong>{companyName}</strong>. Our Managing Director will reach out to you within 12 hours with candidate profiles and trade testing schedules.
                </p>
              </div>

              <div className="flex justify-center pt-4">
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
              <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#B8860B] flex-shrink-0" />
                <span>20-Year KAPEA Licensed Agency • Full Trade Testing & Background Vetting</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Company / Enterprise Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Al-Futtaim Contracting LLC"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eng. Tariq Al-Ghamdi"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Destination Gulf Country *
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="Saudi Arabia">🇸🇦 Saudi Arabia</option>
                    <option value="United Arab Emirates">🇦🇪 United Arab Emirates</option>
                    <option value="Qatar">🇶🇦 Qatar</option>
                    <option value="Kuwait">🇰🇼 Kuwait</option>
                    <option value="Bahrain">🇧🇭 Bahrain</option>
                    <option value="Oman">🇴🇲 Oman</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    City / Project Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Riyadh / NEOM / Dubai / Doha"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. hr@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +966 50 123 4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Industry Sector *
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    <option value="Construction & Engineering">Construction & Infrastructure</option>
                    <option value="Hospitality & Catering">Hospitality, Banquets & Cafes</option>
                    <option value="Healthcare & Nursing">Hospitals & Specialized Clinics</option>
                    <option value="Security & Guarding">Security & Aviation Safety</option>
                    <option value="Logistics & Heavy Transport">Logistics & Heavy Drivers</option>
                    <option value="Facility Management & Cleaning">Facility Management & Cleaning</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Total Workers Needed *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={1000}
                    value={workersNeeded}
                    onChange={(e) => setWorkersNeeded(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Required Job Titles & Skill Requirements *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe positions needed (e.g. 15 Electricians, 10 Plumbers, 5 Nurses with Prometric, 20 Banquet Servers)..."
                  value={rolesDescription}
                  onChange={(e) => setRolesDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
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
                  className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-md flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Submit Manpower Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
