import React from 'react';
import { 
  ShieldCheck, 
  LockKeyhole, 
  FileCheck, 
  Scale, 
  HeartHandshake, 
  CheckCircle2, 
  Building2, 
  Award,
  AlertCircle,
  HelpCircle,
  Sparkles,
  Plane
} from 'lucide-react';
import { ETHICAL_PILLARS } from '../data/initialData';

interface EthicalRecruitmentSectionProps {
  theme: 'dark' | 'light';
  openTalentModal: () => void;
  openEmployerModal: () => void;
}

export const EthicalRecruitmentSection: React.FC<EthicalRecruitmentSectionProps> = ({
  theme,
  openTalentModal,
  openEmployerModal
}) => {
  return (
    <section id="ethical-charter" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
            Ethical Governance & Zero Exploitation Policy
          </span>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
            The <span className="text-[#C5A059]">Golden Hands</span> Candidate Protection Standard
          </h2>

          <p className="text-sm sm:text-base mt-4 leading-relaxed text-gray-800 font-medium">
            For more than two decades, Golden Hands Empowerment Ltd has maintained strict compliance with Kenyan labor laws, KAPEA ethical codes, and bilateral employment frameworks.
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden border-2 border-gray-50 shadow-2xl min-h-[350px] flex flex-col justify-end p-8 group">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
              alt="Professional recruitment"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <div className="relative z-10 space-y-3 text-white">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase bg-[#C5A059] text-black inline-block">
                KAPEA Code of Conduct
              </span>
              <h3 className="text-2xl font-black leading-tight">
                Pre-Departure Orientation & Legal Counseling
              </h3>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: LockKeyhole, title: 'Zero Fees', desc: 'Employers pay for visas and flights. No debt bondage.', sub: 'Employer Sponsored' },
              { icon: Scale, title: 'Bank Salary', desc: 'Direct bank deposits via Musaned/WPS systems.', sub: 'Electronic Guarantee' },
              { icon: HeartHandshake, title: 'Welfare Desk', desc: 'Kenyan liaison officers stationed in Riyadh, Dubai & Doha.', sub: '24/7 Support' }
            ].map((p, i) => (
              <div key={i} className="p-6 rounded-3xl border-2 border-gray-50 bg-white shadow-xl flex flex-col justify-between hover:border-[#C5A059] transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-black text-[#C5A059] flex items-center justify-center shadow-lg">
                    <p.icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-black text-black uppercase tracking-tight">
                    {p.title}
                  </h4>
                  <p className="text-xs text-gray-500 font-bold leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="text-[10px] font-black text-[#C5A059] mt-6 pt-4 border-t border-gray-50 flex items-center gap-2 uppercase tracking-widest">
                  <CheckCircle2 className="w-4 h-4" />
                  {p.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6 Ethical Standard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ETHICAL_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-8 rounded-3xl border-2 border-gray-50 bg-white hover:border-[#C5A059] hover:shadow-2xl transition-all space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-2xl bg-gray-50 text-black border border-gray-100 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-[#C5A059]" />
                </div>
                <span className="text-[10px] font-black text-[#C5A059] uppercase tracking-widest">
                  Pillar {pillar.id}
                </span>
              </div>

              <h4 className="text-base font-black text-black uppercase tracking-tight">
                {pillar.title}
              </h4>

              <p className="text-xs text-gray-600 font-bold leading-relaxed">
                {pillar.description}
              </p>

              <div className="pt-2 text-[10px] font-black text-[#C5A059] flex items-center gap-2 uppercase tracking-widest">
                <CheckCircle2 className="w-4 h-4" />
                <span>{pillar.benefit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="mt-16 p-10 rounded-3xl bg-black border-2 border-[#C5A059] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-black text-[#C5A059] uppercase tracking-tight">
              Seeking Kenyan Manpower?
            </h3>
            <p className="text-sm text-gray-400 font-bold max-w-2xl uppercase tracking-tighter">
              Recruitment, trade testing, GAMCA verification, and flight mobilization.
            </p>
          </div>

          <button
            onClick={openEmployerModal}
            className="relative z-10 px-8 py-4 rounded-full font-black text-xs uppercase tracking-widest bg-[#C5A059] text-black hover:bg-white transition-all flex-shrink-0 shadow-xl border-2 border-[#C5A059]"
          >
            Partner with Us
          </button>
        </div>
      </div>
    </section>
  );
};
