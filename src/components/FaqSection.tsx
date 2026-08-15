import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { FAQ_DATA, CONTACT_INFO } from '../data/initialData';

interface FaqSectionProps {
  theme: 'dark' | 'light';
  openTalentModal: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  theme,
  openTalentModal
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_DATA[0]?.id || null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Candidates & Process', 'Visa & Medical', 'Fees & Transparency', 'Gulf Living & Rights', 'Employers & Manpower'];

  const filteredFaqs = selectedCategory === 'All'
    ? FAQ_DATA
    : FAQ_DATA.filter(f => f.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
            Transparency & Clarity
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
            Frequently Asked <span className="text-[#C5A059]">Questions</span>
          </h2>
          <p className="text-sm sm:text-base mt-4 text-gray-800 font-medium">
            Clear, honest answers about our overseas placement process and safety protocols.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 overflow-x-auto pb-6 mb-12 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border-2 ${
                selectedCategory === cat
                  ? 'bg-black text-[#C5A059] border-black shadow-xl'
                  : 'bg-white border-gray-100 text-black hover:border-[#C5A059]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-3xl border-2 border-gray-50 bg-white hover:border-[#C5A059] transition-all overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-xl bg-black text-[#C5A059] flex items-center justify-center font-black text-xs flex-shrink-0 shadow-lg">
                      Q
                    </span>
                    <h3 className="text-xs sm:text-sm font-black text-black leading-snug uppercase tracking-tight">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="p-2 rounded-full bg-gray-50 border border-gray-100 text-black flex-shrink-0 transition-transform">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-8 pb-8 pt-2 border-t-2 border-gray-50 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed space-y-4 bg-gray-50/50 animate-in slide-in-from-top-2 duration-300">
                    <p>{faq.answer}</p>
                    <div className="pt-4 flex items-center gap-2 text-[10px] font-black text-[#C5A059] uppercase tracking-widest">
                      <ShieldCheck className="w-4 h-4" />
                      <span>KAPEA Accredited Practice</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 p-8 rounded-3xl bg-gray-50 border-2 border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-inner">
          <div className="text-left space-y-2">
            <h4 className="text-sm font-black text-black uppercase tracking-tight">
              Have a specific question?
            </h4>
            <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">
              Counselors at View Park Towers are ready to help.
            </p>
          </div>

          <a
            href={CONTACT_INFO.whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black transition-all flex items-center gap-2 shadow-xl flex-shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            WhatsApp Helpdesk
          </a>
        </div>
      </div>
    </section>
  );
};
