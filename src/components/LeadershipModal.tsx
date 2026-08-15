import React from 'react';
import { TeamMember } from '../types';
import { 
  X, 
  ShieldCheck, 
  Phone, 
  Mail, 
  Building2
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface LeadershipModalProps {
  isOpen: boolean;
  onClose: () => void;
  team: TeamMember[];
  theme: 'dark' | 'light';
}

export const LeadershipModal: React.FC<LeadershipModalProps> = ({
  isOpen,
  onClose,
  team
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-4xl my-6 rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#F8FAFC] p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#0A0A0A] text-[#C5A059]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-xl font-black text-[#0F172A]">
                  Executive Leadership & Welfare Governance
                </h3>
                <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-wider bg-[#0A0A0A] text-[#C5A059]">
                  KAPEA Licensed
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Golden Hands Empowerment Ltd • 20+ Years of Ethical Overseas Placement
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

        {/* Content */}
        <div className="p-6 max-h-[65vh] overflow-y-auto space-y-6">
          {/* Executive Overview Banner */}
          <div className="p-5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <div className="text-xs font-black uppercase tracking-wider text-[#B8860B]">
                Zero Exploitation & Direct Accountability
              </div>
              <h4 className="text-base font-black text-[#0F172A]">
                Leadership Committed to Candidate Protection
              </h4>
              <p className="text-xs text-slate-600 max-w-xl">
                Our founders and welfare directors oversee every bilateral contract with Gulf ministries, embassy registrations, and pre-departure trade testing.
              </p>
            </div>

            <a
              href={`tel:${CONTACT_INFO.phones[0].raw}`}
              className="px-5 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black transition-all flex items-center gap-1.5 flex-shrink-0 shadow-md"
            >
              <Phone className="w-3.5 h-3.5" />
              Direct Executive Line
            </a>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {team.map((member) => (
              <div
                key={member.id}
                className="p-4 rounded-xl border border-slate-200 bg-white space-y-3 flex flex-col justify-between hover:border-[#C5A059] transition-colors shadow-sm"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 flex-shrink-0 shadow-sm"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-0.5">
                    <h5 className="font-black text-sm text-[#0F172A]">{member.name}</h5>
                    <div className="text-xs font-bold text-[#B8860B]">{member.title}</div>
                    <div className="text-[11px] text-slate-500">{member.department}</div>
                    <div className="text-[10px] text-slate-700 font-semibold">
                      {member.experience}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-2.5">
                  {member.bio}
                </p>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100 text-slate-500">
                  <a
                    href={`tel:${member.phone}`}
                    className="hover:text-[#B8860B] flex items-center gap-1 font-mono text-[11px] font-semibold"
                  >
                    <Phone className="w-3 h-3 text-[#B8860B]" />
                    {member.phone}
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="hover:text-[#B8860B] flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <Mail className="w-3 h-3 text-[#B8860B]" />
                    {member.email}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Legal Compliance Footer inside modal */}
          <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-600 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#B8860B]" />
              <span>Head Office: View Park Towers, 26th Floor, Uhuru Highway / University Way, Nairobi</span>
            </div>
            <span className="text-[#0F172A] font-bold">NEA & KAPEA Regulated</span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Official Executive Profile • Golden Hands Empowerment Ltd
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 transition-colors"
          >
            Back to Website
          </button>
        </div>
      </div>
    </div>
  );
};
