import React from 'react';
import { Logo } from './Logo';
import { 
  ShieldCheck, 
  MapPin, 
  PhoneCall, 
  Mail, 
  Lock, 
  Building2, 
  Sparkles, 
  Send, 
  ExternalLink,
  Users
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface FooterProps {
  theme: 'dark' | 'light';
  openTalentModal: () => void;
  openAdminModal: () => void;
  openEmployerModal: () => void;
  openLeadershipModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  theme,
  openTalentModal,
  openAdminModal,
  openEmployerModal,
  openLeadershipModal
}) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-gray-400 border-t-4 border-[#C5A059] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-4 select-none">
              <div className="w-12 h-12 bg-white border-2 border-[#C5A059] rounded-2xl flex items-center justify-center font-black text-black text-lg shadow-2xl">
                GH
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2 leading-none">
                  <span className="text-lg font-black tracking-tight text-white">
                    GOLDEN HANDS <span className="text-[#C5A059]">EMPOWERMENT</span>
                  </span>
                </div>
                <p className="text-[10px] uppercase tracking-widest font-black text-gray-500 mt-2">
                  Honest & Reliable • KAPEA #44102
                </p>
              </div>
            </div>

            <p className="text-xs text-gray-400 font-bold leading-relaxed uppercase tracking-tighter">
              Kenya’s trusted 20-year licensed overseas recruitment agency. Connecting Kenyan professionals to global opportunities.
            </p>

            <div className="p-4 rounded-2xl bg-gray-900 border border-white/5 space-y-2 text-xs text-white">
              <div className="flex items-center gap-2 text-[#C5A059] font-black uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>Zero Exploitation</span>
              </div>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">
                Direct bank deposits & post-deployment welfare desks.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">Opportunities</h4>
            <ul className="space-y-3 text-[10px] font-black uppercase tracking-widest">
              <li><button onClick={() => scrollToSection('jobs')} className="hover:text-white transition-colors">Hot Vacancies</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Mobility Services</button></li>
              <li><button onClick={() => scrollToSection('ethical-charter')} className="hover:text-white transition-colors">Ethical Charter</button></li>
              <li><button onClick={() => scrollToSection('testimonials')} className="hover:text-white transition-colors">Success Stories</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">Governance</h4>
            <ul className="space-y-3 text-[10px] font-black uppercase tracking-widest">
              <li><button onClick={openEmployerModal} className="hover:text-white transition-colors">Hire Manpower</button></li>
              <li><button onClick={openLeadershipModal} className="hover:text-white transition-colors">Executive Leadership</button></li>
              <li><button onClick={openTalentModal} className="hover:text-white transition-colors text-[#C5A059]">Join Talent Pool</button></li>
              <li><button onClick={openAdminModal} className="hover:text-white transition-colors text-gray-600">Staff Portal</button></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-widest text-[#C5A059]">Headquarters</h4>
            <div className="text-[10px] text-gray-400 font-black uppercase tracking-widest space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>View Park Towers, 26th Floor, Nairobi</span>
              </div>
              <div className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
                <span>+254 721 514 222</span>
              </div>
            </div>
            <div className="pt-4">
              <a href={CONTACT_INFO.whatsappDirect} target="_blank" rel="noopener noreferrer" className="w-full py-3 px-4 rounded-full bg-white text-black font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#C5A059] transition-all shadow-xl">
                <span>WhatsApp Desk</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-[9px] font-black uppercase tracking-widest text-gray-600">
          <div>© {new Date().getFullYear()} Golden Hands Empowerment Ltd.</div>
          <div className="flex items-center gap-4">
            <span>KAPEA #44102</span>
            <span>•</span>
            <span>NEA Accredited</span>
            <span>•</span>
            <span>Nairobi, Kenya</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
