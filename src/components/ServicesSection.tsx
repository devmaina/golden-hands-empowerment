import React from 'react';
import { 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  FileCheck2, 
  Stethoscope, 
  GraduationCap, 
  Plane, 
  ShieldCheck, 
  ArrowRight,
  Send,
  Users,
  Wrench,
  FileCheck,
  HeartHandshake
} from 'lucide-react';
import { AGENCY_SERVICES } from '../data/initialData';

interface ServicesSectionProps {
  theme: 'dark' | 'light';
  openTalentModal: () => void;
  openEmployerModal: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  theme,
  openTalentModal,
  openEmployerModal
}) => {
  const serviceImages = [
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=600&q=80',
  ];

  return (
    <section id="services" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
              Comprehensive Overseas Facilitation
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
              Our Recruitment & <span className="text-[#C5A059]">Mobility Services</span>
            </h2>
            <p className="text-sm sm:text-base mt-4 text-gray-700 max-w-2xl font-medium leading-relaxed">
              From NITA-certified trade testing and GAMCA medical approvals to embassy visa stamping and pre-departure briefings.
            </p>
          </div>

          <button
            onClick={openEmployerModal}
            className="px-8 py-4 rounded-full text-[10px] font-black uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black transition-all flex items-center gap-2 shadow-xl"
          >
            <Building2 className="w-4 h-4" />
            Request Proposal
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AGENCY_SERVICES.map((service, index) => (
            <div
              key={service.id}
              className="group rounded-3xl border-2 border-gray-50 bg-white hover:border-[#C5A059] hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div className="relative h-56 w-full overflow-hidden bg-gray-50">
                <img
                  src={serviceImages[index % serviceImages.length]}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-black text-[#C5A059] flex items-center justify-center font-black text-xs border border-[#C5A059]/40 shadow-xl">
                  0{index + 1}
                </div>
                <div className="absolute bottom-4 left-4 text-white font-black text-lg uppercase tracking-tight">
                  {service.title}
                </div>
              </div>

              <div className="p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-gray-600 font-bold leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6 pt-4 border-t border-gray-50 space-y-3">
                    {service.keyDeliverables?.map((deliv, i) => (
                      <div key={i} className="flex items-center gap-2 text-[10px] text-black font-black uppercase tracking-widest">
                        <CheckCircle2 className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                  <span className="text-gray-400">Target Group</span>
                  <span className="text-[#C5A059]">{service.forWho}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gray-50 border-2 border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-inner">
          <div className="space-y-4 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3">
              <ShieldCheck className="w-6 h-6 text-[#C5A059]" />
              <span className="text-sm font-black uppercase tracking-widest text-black">
                NITA & TVETA Certified Trade Testing Facility
              </span>
            </div>
            <p className="text-xs text-gray-500 font-bold max-w-2xl leading-relaxed uppercase tracking-tighter">
              Practical skill assessments for technical roles in strict alignment with GCC employer standards before visa lodging.
            </p>
          </div>

          <button
            onClick={openTalentModal}
            className="px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all flex-shrink-0 shadow-xl border-2 border-black"
          >
            Enroll in Skills Assessment
          </button>
        </div>
      </div>
    </section>
  );
};
