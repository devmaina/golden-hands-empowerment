import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Briefcase, 
  ShieldCheck, 
  Users, 
  Building2, 
  HelpCircle, 
  PhoneCall, 
  Lock, 
  Sparkles,
  Send,
  MessageSquare,
  FileText,
  ChevronDown,
  MapPin
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface NavbarProps {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  openTalentModal: () => void;
  openAdminModal: () => void;
  openEmployerModal: () => void;
  openLeadershipModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  activeSection,
  setActiveSection,
  openTalentModal,
  openAdminModal,
  openEmployerModal,
  openLeadershipModal
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'jobs', label: 'Gulf Jobs', icon: Briefcase, badge: 'Hot' },
    { id: 'ethical-charter', label: 'Zero Exploitation', icon: ShieldCheck },
    { id: 'services', label: 'Services', icon: Sparkles },
    { id: 'testimonials', label: 'Success Stories', icon: Users },
    { id: 'leadership', label: 'Leadership', icon: ShieldCheck },
    { id: 'blog', label: 'Guides & News', icon: FileText },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'contact', label: 'Contact', icon: PhoneCall },
  ];

  const handleNavClick = (id: string) => {
    if (id === 'leadership') {
      openLeadershipModal();
      setMobileMenuOpen(false);
      return;
    }
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white border-b border-[#C5A059] shadow-sm py-2'
            : 'bg-white border-b border-gray-100 py-4'
        }`}
      >
        {/* Main Navbar Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo Brand */}
          <button
            onClick={() => handleNavClick('hero')}
            className="text-left focus:outline-none flex-shrink-0"
            aria-label="Golden Hands Home"
          >
            <Logo size="md" theme="light" />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-[11px] font-bold uppercase tracking-widest text-black">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`transition-all relative py-1 hover:text-[#C5A059] ${
                    isActive ? 'text-[#C5A059]' : 'text-black'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#C5A059]"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-3">
            {/* Candidate Talent Pool CTA Pill */}
            <button
              onClick={openTalentModal}
              className="px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-black text-[#C5A059] border border-black hover:bg-[#C5A059] hover:text-black transition-all active:scale-95 flex items-center gap-2"
            >
              <Sparkles className="w-3 h-3" />
              Enroll Free
            </button>

            {/* Staff Portal Icon */}
            <button
              onClick={openAdminModal}
              title="Staff Portal"
              className="p-2 rounded-full text-black hover:bg-gray-100 transition-colors"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-black hover:bg-gray-100 focus:outline-none transition-colors"
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>


      {/* Mobile Drawer Overlay & Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white animate-in fade-in duration-200">
          {/* Mobile Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-white">
            <Logo size="sm" theme="light" />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Dropdown Section Selector */}
          <div className="p-4 bg-[#F8FAFC] border-b border-slate-200">
            <label className="block text-[10px] font-extrabold uppercase tracking-widest text-[#B8860B] mb-1.5">
              Quick Jump to Section:
            </label>
            <div className="relative">
              <select
                value={activeSection}
                onChange={(e) => handleNavClick(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-slate-300 text-slate-900 appearance-none focus:outline-none focus:border-[#C5A059]"
              >
                <option value="jobs">🌍 Available Gulf Vacancies (Hot)</option>
                <option value="ethical-charter">🛡️ Zero Exploitation Charter</option>
                <option value="services">✨ Services & Trade Testing</option>
                <option value="testimonials">⭐ Success Stories & Verified Placements</option>
                <option value="leadership">👔 Executive Leadership & Governance</option>
                <option value="blog">📖 Gulf Career & Medical Guides</option>
                <option value="faqs">❓ Frequently Asked Questions</option>
                <option value="contact">📞 Nairobi Office & Contacts</option>
              </select>
              <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Mobile Menu Nav Links List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between p-3.5 rounded-xl text-left font-bold text-xs uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#0A0A0A] text-[#C5A059]'
                      : 'text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-lg ${isActive ? 'bg-[#1A1A1A] text-[#C5A059]' : 'bg-slate-100 text-slate-700'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="px-2 py-0.5 text-[9px] bg-[#C5A059] text-black font-extrabold rounded-full">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Mobile CTAs */}
            <div className="pt-4 mt-2 border-t border-slate-200 space-y-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openTalentModal();
                }}
                className="w-full py-3.5 rounded-xl bg-[#0A0A0A] text-[#C5A059] font-extrabold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-black/10"
              >
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                Enroll for Future Gulf Opportunities (Free)
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openEmployerModal();
                }}
                className="w-full py-3 rounded-xl border border-slate-300 text-slate-800 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 bg-[#F8FAFC]"
              >
                <Building2 className="w-4 h-4 text-[#B8860B]" />
                For Gulf Employers (Hire Manpower)
              </button>

              {/* Direct Helpdesk box */}
              <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs space-y-2 text-slate-700">
                <div className="font-bold text-[#0F172A] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#B8860B]" />
                  Golden Hands Empowerment Ltd
                </div>
                <div className="text-[11px] text-slate-600 space-y-1 font-medium">
                  <p>📍 View Park Towers, 26th Floor, Nairobi CBD</p>
                  <p>📞 +254 721 514 222 / 0700 394 595</p>
                  <p>✉️ goldenhandsempowerment@gmail.com</p>
                </div>
                <a
                  href={CONTACT_INFO.whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 w-full py-2 rounded-lg bg-[#0A0A0A] text-[#C5A059] text-center font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Chat on WhatsApp Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
