import React from 'react';
import { TeamMember } from '../types';
import { 
  Users, 
  Phone, 
  Mail, 
  Award, 
  ShieldCheck, 
  CheckCircle2,
  Sparkles,
  MessageSquare
} from 'lucide-react';

interface TeamSectionProps {
  team: TeamMember[];
  theme: 'dark' | 'light';
}

export const TeamSection: React.FC<TeamSectionProps> = ({ team, theme }) => {
  return (
    <section id="team" className="py-20 border-t border-[#2A2A2A] bg-[#050505] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3 py-1 bg-[#1A1A1A] border border-[#C5A059]/30 text-[#C5A059] text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
            Executive Leadership & Welfare Administration
          </span>

          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight">
            Meet Our <span className="text-[#C5A059]">Leadership & Welfare Team</span>
          </h2>

          <p className="text-xs sm:text-sm mt-3 leading-relaxed text-gray-400">
            Backed by 20+ years of KAPEA leadership, our directors, secretaries, and legal compliance officers ensure every Kenyan worker is deployed safely with full welfare protections.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member) => (
            <div
              key={member.id}
              className="rounded-xl border border-[#222222] bg-[#111111] overflow-hidden hover:border-[#C5A059]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo with Overlay Badge */}
                <div className="relative h-64 overflow-hidden group">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                  
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-[#C5A059] text-black">
                    {member.experience}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                      {member.title}
                    </div>
                    <h3 className="text-base font-bold text-white">
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Bio & Department */}
                <div className="p-4 space-y-2">
                  <div className="text-[11px] font-semibold text-[#C5A059]">
                    {member.department}
                  </div>

                  <p className="text-xs leading-relaxed line-clamp-4 text-gray-400">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Direct Contact Bar */}
              <div className="p-4 border-t border-[#222222] bg-[#0A0A0A] space-y-2 text-xs">
                <a
                  href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center gap-2 text-gray-300 hover:text-[#C5A059] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                  <span className="font-mono text-xs truncate">{member.phone}</span>
                </a>

                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 text-gray-400 hover:text-[#C5A059] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                  <span className="text-xs truncate">{member.email}</span>
                </a>

                <div className="pt-2">
                  <a
                    href={`https://wa.me/${member.phone.replace(/[^0-9]/g, '')}?text=Hello%20${encodeURIComponent(member.name)}%2C%20I%20am%20reaching%20out%20from%20the%20Golden%20Hands%20Empowerment%20website.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 rounded bg-[#1A1A1A] hover:bg-[#222222] text-[#C5A059] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors border border-[#2A2A2A]"
                  >
                    <MessageSquare className="w-3 h-3 text-emerald-400" />
                    Direct Message
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Office Visiting Address Card */}
        <div className="mt-12 p-6 rounded-xl border border-[#222222] bg-[#111111] text-center max-w-2xl mx-auto">
          <h4 className="text-xs font-bold text-[#C5A059] uppercase tracking-wider mb-1">
            Visit Our Nairobi Consultation Center
          </h4>
          <p className="text-xs text-gray-300 leading-relaxed">
            <strong>Headquarters:</strong> Maendeleo House, 8th Floor, Loita Street / Monrovia St, Nairobi CBD.<br />
            <strong>Office Hours:</strong> Monday – Friday: 8:00 AM – 5:30 PM | Saturday: 9:00 AM – 2:00 PM.
          </p>
        </div>

      </div>
    </section>
  );
};

