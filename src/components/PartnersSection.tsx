import React from 'react';
import { Building2, ShieldCheck, Globe, CheckCircle2 } from 'lucide-react';
import { GULF_PARTNERS } from '../data/initialData';

interface PartnersSectionProps {
  theme: 'dark' | 'light';
  openEmployerModal: () => void;
}

export const PartnersSection: React.FC<PartnersSectionProps> = ({
  theme,
  openEmployerModal
}) => {
  return (
    <section className="py-14 sm:py-16 border-t border-slate-200 bg-white text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-block px-3.5 py-1 bg-[#F8FAFC] border border-[#C5A059]/40 text-[#B8860B] text-[10px] font-extrabold uppercase tracking-widest rounded-full mb-2.5">
            Verified Bilateral Partners
          </span>
          <h2 className="text-xl sm:text-3xl font-black text-[#0F172A]">
            Direct Gulf Employers & Global Industry Giants
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1.5">
            We partner strictly with accredited international contractors, five-star hospitality brands, and government healthcare networks.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {GULF_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] hover:bg-white hover:border-[#C5A059] hover:shadow-md transition-all text-center flex flex-col justify-between"
            >
              <div>
                <span className="text-2xl block mb-1">{partner.flag}</span>
                <h4 className="text-xs font-black text-[#0F172A] line-clamp-1">
                  {partner.name}
                </h4>
                <div className="text-[10px] font-semibold text-[#B8860B] mt-0.5">
                  {partner.sector}
                </div>
              </div>
              
              <div className="text-[9px] font-bold text-slate-500 mt-2 pt-2 border-t border-slate-200 flex items-center justify-center gap-1">
                <CheckCircle2 className="w-2.5 h-2.5 text-[#B8860B]" />
                {partner.country}
              </div>
            </div>
          ))}
        </div>

        {/* Institutional Accreditation Badges */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-slate-600">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
            <span>KAPEA Member Agency #44102</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
            <span>National Employment Authority (NEA) Accredited</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
            <span>Musaned & Qiwa Integrated Recruitment Portal</span>
          </div>
        </div>

      </div>
    </section>
  );
};
