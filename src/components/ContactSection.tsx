import React, { useState } from 'react';
import { 
  MapPin, 
  PhoneCall, 
  Mail, 
  Clock, 
  Send, 
  ShieldCheck, 
  MessageSquare, 
  CheckCircle2
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface ContactSectionProps {
  theme: 'dark' | 'light';
  onInquirySubmitted?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onInquirySubmitted
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    inquiryType: 'job_application',
    targetCountry: 'Saudi Arabia',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onInquirySubmitted) onInquirySubmitted();
    }, 900);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
            Visit or Get in Touch
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
            Nairobi Head Office & <span className="text-[#C5A059]">Recruitment Desk</span>
          </h2>
          <p className="text-sm sm:text-base mt-4 text-gray-800 font-medium leading-relaxed">
            Walk into our headquarters in Nairobi CBD for document verification or confidential career counseling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Office Details */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Address Box */}
            <div className="p-8 rounded-3xl border-2 border-gray-50 bg-white shadow-xl space-y-6">
              {[
                { icon: MapPin, label: 'Head Office Location', val: CONTACT_INFO.locations[0]?.address, sub: 'View Park Towers, 26th Floor, Nairobi' },
                { icon: PhoneCall, label: 'Official Phone Lines', val: '+254 721 514 222 / 0700 394 595', sub: 'Abbas Funguti (CEO) & Wangui Njoki (Admin)' },
                { icon: Mail, label: 'Email Correspondence', val: CONTACT_INFO.emails[0], sub: 'Response within 4 working hours' },
                { icon: Clock, label: 'Working Hours', val: 'Mon – Fri: 8:00 AM – 5:30 PM', sub: 'Saturday: 9:00 AM – 2:00 PM' }
              ].map((item, idx) => (
                <div key={idx} className={`flex items-start gap-4 ${idx > 0 ? 'pt-6 border-t border-gray-50' : ''}`}>
                  <div className="w-12 h-12 rounded-2xl bg-black text-[#C5A059] flex items-center justify-center flex-shrink-0 shadow-lg">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</h4>
                    <p className="text-sm font-black text-black mt-1 uppercase tracking-tight">
                      {item.val}
                    </p>
                    <p className="text-[10px] text-[#C5A059] font-black uppercase tracking-widest mt-1">
                      {item.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct WhatsApp Callout Banner */}
            <div className="p-8 rounded-3xl bg-black border-2 border-[#C5A059] text-white space-y-6 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 flex items-center gap-3">
                <MessageSquare className="w-6 h-6 text-[#C5A059]" />
                <h4 className="text-base font-black text-[#C5A059] uppercase tracking-tight">
                  WhatsApp Helpdesk
                </h4>
              </div>
              <p className="relative z-10 text-xs text-gray-400 font-bold leading-relaxed uppercase tracking-tighter">
                Connect directly with our senior candidate counselors for immediate answers regarding interview schedules.
              </p>
              <a
                href={CONTACT_INFO.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 w-full py-4 rounded-full bg-[#C5A059] text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white transition-all shadow-xl border-2 border-[#C5A059]"
              >
                <MessageSquare className="w-4 h-4" />
                Chat with Desk
              </a>
            </div>

          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border-2 border-gray-50 shadow-2xl">
            {submitted ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-20 h-20 rounded-full bg-black text-[#C5A059] border-2 border-[#C5A059] flex items-center justify-center mx-auto shadow-2xl animate-in zoom-in duration-500">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-black uppercase tracking-tight">
                  Inquiry Received
                </h3>
                <p className="text-xs text-gray-500 font-bold max-w-md mx-auto leading-relaxed uppercase tracking-tighter">
                  Thank you. An assigned recruitment counselor will review your inquiry and reach out within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest bg-gray-50 text-black border-2 border-gray-100 hover:border-black transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-black text-black uppercase tracking-tight">
                    Send an Official Inquiry
                  </h3>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-2">
                    Professional response guaranteed within 24 hours.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Samuel Kariuki"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                      WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0712 345 678"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. samuel@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059] appearance-none"
                    >
                      <option value="job_application">Job Application</option>
                      <option value="employer_manpower">Employer Quota</option>
                      <option value="document_verification">Visa Verification</option>
                      <option value="welfare_support">Welfare Desk</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">
                    Message / Specialization
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Provide details about your qualifications..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-full bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black font-black text-[10px] uppercase tracking-widest transition-all shadow-xl flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Processing..." : <><Send className="w-4 h-4" /> Submit Inquiry</>}
                </button>

                <div className="pt-2 flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                  Data Protected • DPA 2019
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
