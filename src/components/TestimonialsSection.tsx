import React from 'react';
import { Star, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/initialData';

interface TestimonialsSectionProps {
  theme: 'dark' | 'light';
  openTalentModal: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  theme,
  openTalentModal
}) => {
  return (
    <section id="testimonials" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
            Proven Results & Success Stories
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
            Voices of <span className="text-[#C5A059]">Golden Hands</span>
          </h2>
          <p className="text-sm sm:text-base mt-4 text-gray-800 font-medium max-w-2xl mx-auto leading-relaxed">
            Join 18,500+ professionals who secured honest, well-paying global careers through our recruitment pathway.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="p-8 rounded-3xl border-2 border-gray-50 bg-white shadow-xl flex flex-col justify-between hover:border-[#C5A059] transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C5A059] text-[#C5A059]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-black text-[#C5A059] uppercase tracking-widest">
                    {t.yearPlaced}
                  </span>
                </div>

                <h4 className="text-base font-black text-black mb-4 leading-snug uppercase tracking-tight">
                  "{t.headline}"
                </h4>

                <p className="text-xs text-gray-600 font-medium leading-relaxed italic mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-6 border-t border-gray-50">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-[#C5A059]/20"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-black text-black truncate uppercase tracking-tight">
                      {t.name}
                    </h4>
                    {t.verified && <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />}
                  </div>
                  <p className="text-[10px] text-[#C5A059] font-black uppercase tracking-widest truncate">
                    {t.role}
                  </p>
                  <p className="text-[9px] text-gray-400 font-bold flex items-center gap-1 mt-1 truncate">
                    <MapPin className="w-3 h-3" />
                    {t.companyOrLocation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            onClick={openTalentModal}
            className="px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black transition-all shadow-xl"
          >
            Start Your Journey
          </button>
        </div>
      </div>
    </section>
  );
};
