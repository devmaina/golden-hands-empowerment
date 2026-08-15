import React, { useState } from 'react';
import { Job, JobApplication, EmployerInquiry, TalentPoolSubmission } from '../types';
import { 
  Lock, 
  Unlock, 
  X, 
  Plus, 
  Trash2, 
  Edit3, 
  Download, 
  Users, 
  Briefcase, 
  Building2, 
  Search, 
  Phone, 
  Mail, 
  Sparkles,
  AlertCircle,
  Clock,
  MapPin,
  Globe2,
  DollarSign,
  ChevronRight,
  Flame,
  CheckCircle2,
  Image as ImageIcon
} from 'lucide-react';

interface AdminPortalProps {
  isOpen: boolean;
  onClose: () => void;
  jobs: Job[];
  onAddJob: (job: Job) => void;
  onEditJob: (job: Job) => void;
  onDeleteJob: (id: string) => void;
  applications: JobApplication[];
  onUpdateAppStatus: (appId: string, status: JobApplication['status']) => void;
  employerInquiries: EmployerInquiry[];
  talentPool: TalentPoolSubmission[];
  theme: 'dark' | 'light';
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  isOpen,
  onClose,
  jobs,
  onAddJob,
  onEditJob,
  onDeleteJob,
  applications,
  onUpdateAppStatus,
  employerInquiries,
  talentPool
}) => {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState('');
  const [authError, setAuthError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications' | 'employers' | 'talent'>('jobs');

  // Job Form Modal State
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  // --- COMPREHENSIVE JOB FORM STATE ---
  const [formJob, setFormJob] = useState<Partial<Job>>({});
  const [respInput, setRespInput] = useState('');
  const [reqInput, setReqInput] = useState('');
  const [benInput, setBenInput] = useState('');

  if (!isOpen) return null;

  // Handle Login Authentication
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPin === '1991' || adminPin === '2026' || adminPin === '1234') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Unauthorized. Use PIN 1991.');
    }
  };

  const handleOpenAddJob = () => {
    setEditingJob(null);
    setFormJob({
      title: '',
      category: 'Hospitality',
      country: 'Saudi Arabia',
      countryCode: 'SA',
      flag: '🇸🇦',
      city: 'Riyadh',
      salary: '',
      salaryKES: '',
      currency: 'SAR',
      positionsOpen: 10,
      contractDuration: '2 Years (Renewable)',
      workingHours: '8 Hours / Day',
      accommodation: 'Provided (Free)',
      transportation: 'Provided (Free)',
      medicalInsurance: 'Full GCC Coverage Included',
      airTicket: 'Free Return Ticket',
      visaStatus: 'Free Employment Visa by Employer',
      medicalGamcaFee: 'KES 12,000',
      commissionNotice: 'KAPEA Regulated Standard Processing',
      experienceRequired: '1-3 Years',
      educationRequired: 'KCSE / Diploma',
      genderPreference: 'Any',
      urgent: true,
      featured: true,
      postedDate: new Date().toISOString().split('T')[0],
      deadline: 'In 30 Days',
      employerName: '',
      description: '',
      responsibilities: [],
      requirements: [],
      benefits: []
    });
    setRespInput('');
    setReqInput('');
    setBenInput('');
    setIsJobModalOpen(true);
  };

  const handleOpenEditJob = (job: Job) => {
    setEditingJob(job);
    setFormJob({ ...job });
    setRespInput('');
    setReqInput('');
    setBenInput('');
    setIsJobModalOpen(true);
  };

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    const finalJob = {
      ...formJob,
      id: editingJob ? editingJob.id : `job-${Date.now()}`,
    } as Job;

    if (editingJob) {
      onEditJob(finalJob);
    } else {
      onAddJob(finalJob);
    }
    setIsJobModalOpen(false);
  };

  // List management helpers
  const addItem = (type: 'resp' | 'req' | 'ben') => {
    if (type === 'resp' && respInput) {
      setFormJob({ ...formJob, responsibilities: [...(formJob.responsibilities || []), respInput] });
      setRespInput('');
    }
    if (type === 'req' && reqInput) {
      setFormJob({ ...formJob, requirements: [...(formJob.requirements || []), reqInput] });
      setReqInput('');
    }
    if (type === 'ben' && benInput) {
      setFormJob({ ...formJob, benefits: [...(formJob.benefits || []), benInput] });
      setBenInput('');
    }
  };

  const removeItem = (type: 'resp' | 'req' | 'ben', index: number) => {
    if (type === 'resp') {
      const filtered = formJob.responsibilities?.filter((_, i) => i !== index);
      setFormJob({ ...formJob, responsibilities: filtered });
    }
    if (type === 'req') {
      const filtered = formJob.requirements?.filter((_, i) => i !== index);
      setFormJob({ ...formJob, requirements: filtered });
    }
    if (type === 'ben') {
      const filtered = formJob.benefits?.filter((_, i) => i !== index);
      setFormJob({ ...formJob, benefits: filtered });
    }
  };

  const handleCountryChange = (country: string) => {
    const flagMap: Record<string, string> = {
      'Saudi Arabia': '🇸🇦', 'United Arab Emirates': '🇦🇪', 'Qatar': '🇶🇦', 
      'Kuwait': '🇰🇼', 'Bahrain': '🇧🇭', 'Oman': '🇴🇲', 'United Kingdom': '🇬🇧', 'Poland (EU Corridor)': '🇵🇱'
    };
    const codeMap: Record<string, string> = {
      'Saudi Arabia': 'SA', 'United Arab Emirates': 'AE', 'Qatar': 'QA', 
      'Kuwait': 'KW', 'Bahrain': 'BH', 'Oman': 'OM', 'United Kingdom': 'GB', 'Poland (EU Corridor)': 'PL'
    };
    const curMap: Record<string, string> = {
      'Saudi Arabia': 'SAR', 'United Arab Emirates': 'AED', 'Qatar': 'QAR', 
      'Kuwait': 'KWD', 'Bahrain': 'BHD', 'Oman': 'OMR', 'United Kingdom': 'GBP', 'Poland (EU Corridor)': 'PLN'
    };
    setFormJob({ 
      ...formJob, 
      country, 
      flag: flagMap[country] || '🌍', 
      countryCode: codeMap[country] || 'XX',
      currency: curMap[country] || 'USD'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-6xl my-6 rounded-3xl border-2 border-gray-100 bg-white text-black shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header Bar */}
        <div className="bg-white p-6 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-black text-[#C5A059] shadow-xl">
              {isAuthenticated ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-lg sm:text-2xl font-black text-black uppercase tracking-tight">Golden Hands Empowerment</h3>
                <span className="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest bg-[#C5A059] text-black">ADMIN</span>
              </div>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Global Recruitment Command Center</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 rounded-full text-gray-400 hover:text-black hover:bg-gray-50 transition-all"><X className="w-6 h-6" /></button>
        </div>

        {!isAuthenticated ? (
          <div className="p-10 max-w-md mx-auto text-center space-y-8 flex-1 flex flex-col justify-center">
            <div className="w-20 h-20 rounded-full bg-white border-4 border-[#C5A059] text-black flex items-center justify-center mx-auto shadow-2xl"><Lock className="w-8 h-8 text-black" /></div>
            <div>
              <h4 className="text-2xl font-black text-black uppercase tracking-tight">Security Access</h4>
              <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-2">PIN Required to Manage Jobs & Candidates</p>
            </div>
            {authError && <div className="p-4 rounded-2xl bg-gray-50 border-2 border-gray-100 text-[10px] text-black font-black uppercase tracking-widest flex items-start gap-3 text-left"><AlertCircle className="w-5 h-5 flex-shrink-0 text-[#C5A059]" /><span>{authError}</span></div>}
            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Security PIN</label>
                <input type="password" placeholder="••••" value={adminPin} onChange={(e) => setAdminPin(e.target.value)} className="w-full px-5 py-3.5 rounded-2xl text-xs sm:text-sm bg-gray-50 border-2 border-gray-100 text-black font-bold focus:outline-none focus:border-[#C5A059]" />
              </div>
              <button type="submit" className="w-full py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black shadow-xl flex items-center justify-center gap-2 transition-all">Authenticate</button>
            </form>
          </div>
        ) : (
          <>
            {/* Authenticated Tabs */}
            <div className="flex items-center justify-between border-b border-gray-100 px-8 bg-white overflow-x-auto text-[10px] font-black uppercase tracking-widest flex-shrink-0">
              <div className="flex gap-4">
                <button onClick={() => setActiveTab('jobs')} className={`py-4 px-4 border-b-4 flex items-center gap-2 transition-all ${activeTab === 'jobs' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}><Briefcase className="w-4 h-4" />Jobs ({jobs.length})</button>
                <button onClick={() => setActiveTab('applications')} className={`py-4 px-4 border-b-4 flex items-center gap-2 transition-all ${activeTab === 'applications' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}><Users className="w-4 h-4" />Pipeline ({applications.length})</button>
                <button onClick={() => setActiveTab('employers')} className={`py-4 px-4 border-b-4 flex items-center gap-2 transition-all ${activeTab === 'employers' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}><Building2 className="w-4 h-4" />Quotas ({employerInquiries.length})</button>
                <button onClick={() => setActiveTab('talent')} className={`py-4 px-4 border-b-4 flex items-center gap-2 transition-all ${activeTab === 'talent' ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'}`}><Sparkles className="w-4 h-4" />Talent ({talentPool.length})</button>
              </div>
              <button onClick={() => setIsAuthenticated(false)} className="text-[10px] text-gray-400 hover:text-black font-black uppercase tracking-widest py-2">Sign Out</button>
            </div>

            {/* Tab Content */}
            <div className="p-8 overflow-y-auto flex-1 custom-scrollbar">
              {activeTab === 'jobs' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div><h4 className="text-xl font-black text-black uppercase tracking-tight">Active Job Catalog</h4><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-1">Live vacancies accessible to candidates</p></div>
                    <button onClick={handleOpenAddJob} className="px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black shadow-xl flex items-center gap-2 transition-all"><Plus className="w-4 h-4" />Add New Job</button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {jobs.map((job) => (
                      <div key={job.id} className="p-5 rounded-3xl border-2 border-gray-50 bg-white space-y-4 flex flex-col justify-between shadow-sm hover:border-[#C5A059] transition-all group">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-[10px] font-black text-black uppercase tracking-widest"><span>{job.flag}</span><span>{job.country}</span></span>
                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${job.urgent ? 'bg-black text-[#C5A059]' : 'bg-gray-100 text-black'}`}>{job.urgent ? 'Urgent' : 'Regular'}</span>
                          </div>
                          <h5 className="font-black text-lg text-black mt-2 line-clamp-1 uppercase tracking-tight group-hover:text-[#C5A059] transition-colors">{job.title}</h5>
                          <div className="text-[10px] font-black text-[#C5A059] mt-1 uppercase tracking-widest">{job.salary} • {job.positionsOpen} Vacancies</div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                          <span className="text-[9px] text-gray-400 uppercase font-black">{job.category}</span>
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleOpenEditJob(job)} className="p-2 rounded-full border-2 border-gray-100 text-black hover:border-black"><Edit3 className="w-3.5 h-3.5" /></button>
                            <button onClick={() => {if (confirm(`Remove ${job.title}?`)) onDeleteJob(job.id);}} className="p-2 rounded-full border-2 border-gray-100 text-red-500 hover:bg-red-50"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'applications' && (
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h4 className="text-xl font-black text-black uppercase tracking-tight">Candidate Pipeline</h4>
                    <button className="px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest bg-black text-[#C5A059] border-2 border-black hover:bg-[#C5A059] hover:text-black shadow-xl flex items-center gap-2 transition-all"><Download className="w-4 h-4" />Export CSV</button>
                  </div>
                  <div className="overflow-x-auto rounded-3xl border-2 border-gray-50">
                    <table className="w-full text-left text-[10px] text-black">
                      <thead className="bg-gray-50 text-[10px] font-black uppercase tracking-widest text-black border-b-2 border-gray-100">
                        <tr><th className="p-4">Ref</th><th className="p-4">Candidate</th><th className="p-4">Job Role</th><th className="p-4">Status</th></tr>
                      </thead>
                      <tbody className="divide-y-2 divide-gray-50 font-bold uppercase tracking-tight">
                        {applications.map(app => (
                          <tr key={app.id} className="hover:bg-gray-50">
                            <td className="p-4 font-mono text-[#C5A059]">{app.id}</td>
                            <td className="p-4"><div>{app.fullName}</div><div className="text-[8px] text-gray-400">{app.phone}</div></td>
                            <td className="p-4"><div>{app.jobTitle}</div><div className="text-[8px] text-gray-400">{app.jobCountry}</div></td>
                            <td className="p-4">
                              <select 
                                value={app.status} 
                                onChange={(e) => onUpdateAppStatus(app.id, e.target.value as any)}
                                className="px-2 py-1 rounded-lg border-2 border-gray-100 bg-white text-[9px] font-black uppercase outline-none focus:border-black"
                              >
                                <option value="Received">Received</option>
                                <option value="Interview Shortlist">Shortlist</option>
                                <option value="Medical Screening">Medical</option>
                                <option value="Visa Processing">Visa</option>
                                <option value="Approved & Deployed">Deployed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {(activeTab === 'employers' || activeTab === 'talent') && (
                <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                  <Lock className="w-12 h-12 text-[#C5A059] mx-auto mb-4" />
                  <h4 className="text-xl font-black text-black uppercase tracking-tight">Module Protected</h4>
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mt-2">Enhanced security synchronization active</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* --- COMPREHENSIVE JOB EDITOR MODAL --- */}
        {isJobModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto">
            <div className="w-full max-w-4xl my-6 rounded-3xl border-2 border-[#C5A059]/30 bg-white text-black shadow-2xl flex flex-col max-h-[90vh]">
              <div className="p-6 border-b border-gray-100 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-black text-[#C5A059]"><Briefcase className="w-5 h-5" /></div>
                  <h4 className="text-xl font-black text-black uppercase tracking-tight">{editingJob ? 'Refine Vacancy' : 'Create Vacancy'}</h4>
                </div>
                <button onClick={() => setIsJobModalOpen(false)} className="p-2.5 rounded-full text-gray-400 hover:text-black hover:bg-gray-50"><X className="w-6 h-6" /></button>
              </div>

              <form onSubmit={handleSaveJob} className="flex-1 overflow-y-auto p-8 custom-scrollbar space-y-10">
                {/* 1. Basic Info Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-gray-50">
                    <span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-black">1</span>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Core Vacancy Details</h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><Briefcase className="w-3 h-3 text-[#C5A059]" />Job Title</label>
                      <input type="text" required value={formJob.title || ''} onChange={(e) => setFormJob({...formJob, title: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" placeholder="e.g. Executive Chef" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><Clock className="w-3 h-3 text-[#C5A059]" />Category</label>
                      <select value={formJob.category || 'Hospitality'} onChange={(e) => setFormJob({...formJob, category: e.target.value as any})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none">
                        <option value="Hospitality">Hospitality</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Skilled Trades">Skilled Trades</option>
                        <option value="Security">Security</option>
                        <option value="Domestic & Housekeeping">Domestic</option>
                        <option value="Construction & Engineering">Construction</option>
                        <option value="Logistics & Drivers">Logistics</option>
                        <option value="Agriculture & Food Processing">Agriculture</option>
                        <option value="Technical & IT">IT & Tech</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><Globe2 className="w-3 h-3 text-[#C5A059]" />Country</label>
                      <select value={formJob.country || 'Saudi Arabia'} onChange={(e) => handleCountryChange(e.target.value)} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none">
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="United Arab Emirates">UAE</option>
                        <option value="Qatar">Qatar</option>
                        <option value="Kuwait">Kuwait</option>
                        <option value="Bahrain">Bahrain</option>
                        <option value="Oman">Oman</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Poland (EU Corridor)">Poland / EU</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><MapPin className="w-3 h-3 text-[#C5A059]" />City</label>
                      <input type="text" required value={formJob.city || ''} onChange={(e) => setFormJob({...formJob, city: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" placeholder="e.g. Riyadh" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><Users className="w-3 h-3 text-[#C5A059]" />Vacancies</label>
                      <input type="number" required value={formJob.positionsOpen || 0} onChange={(e) => setFormJob({...formJob, positionsOpen: Number(e.target.value)})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" />
                    </div>
                  </div>
                </div>

                {/* 2. Salary & Terms Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-gray-50">
                    <span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-black">2</span>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Compensation & Terms</h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><DollarSign className="w-3 h-3 text-[#C5A059]" />Foreign Salary</label>
                      <input type="text" required value={formJob.salary || ''} onChange={(e) => setFormJob({...formJob, salary: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" placeholder="e.g. 4,500 SAR / Month" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><DollarSign className="w-3 h-3 text-[#C5A059]" />Salary KES (Estimate)</label>
                      <input type="text" required value={formJob.salaryKES || ''} onChange={(e) => setFormJob({...formJob, salaryKES: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" placeholder="e.g. KES 155,000 / Month" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black">Contract Duration</label>
                      <input type="text" value={formJob.contractDuration || ''} onChange={(e) => setFormJob({...formJob, contractDuration: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black">Working Hours</label>
                      <input type="text" value={formJob.workingHours || ''} onChange={(e) => setFormJob({...formJob, workingHours: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black">Visa Status</label>
                      <select value={formJob.visaStatus || 'Free Employment Visa by Employer'} onChange={(e) => setFormJob({...formJob, visaStatus: e.target.value as any})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none">
                        <option value="Free Employment Visa by Employer">Free Employment Visa</option>
                        <option value="Guaranteed Work Permit">Guaranteed Permit</option>
                        <option value="Verified Work Visa">Verified Visa</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Description & Detailed Requirements (Lists) */}
                <div className="space-y-8">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-gray-50">
                    <span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-black">3</span>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Detailed Criteria</h5>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black">Short Description</label>
                    <textarea rows={3} value={formJob.description || ''} onChange={(e) => setFormJob({...formJob, description: e.target.value})} className="w-full px-5 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none resize-none" placeholder="Briefly describe the role..." />
                  </div>

                  {/* List Builders */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Responsibilities */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center justify-between">Responsibilities <Plus className="w-3 h-3 text-[#C5A059]" /></label>
                      <div className="flex gap-2">
                        <input type="text" value={respInput} onChange={(e) => setRespInput(e.target.value)} className="flex-1 px-4 py-2 rounded-xl bg-gray-50 border-2 border-gray-100 text-xs font-bold" placeholder="Add duty..." />
                        <button type="button" onClick={() => addItem('resp')} className="p-2 rounded-xl bg-black text-[#C5A059]"><Plus className="w-4 h-4" /></button>
                      </div>
                      <ul className="space-y-2">
                        {formJob.responsibilities?.map((item, idx) => (
                          <li key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-[10px] font-bold flex items-center justify-between gap-2 uppercase tracking-tight">
                            <span className="truncate">{item}</span>
                            <button type="button" onClick={() => removeItem('resp', idx)} className="text-red-500 hover:scale-110"><Trash2 className="w-3 h-3" /></button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Requirements */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center justify-between">Requirements <Plus className="w-3 h-3 text-[#C5A059]" /></label>
                      <div className="flex gap-2">
                        <input type="text" value={reqInput} onChange={(e) => setReqInput(e.target.value)} className="flex-1 px-4 py-2 rounded-xl bg-gray-50 border-2 border-gray-100 text-xs font-bold" placeholder="Add requirement..." />
                        <button type="button" onClick={() => addItem('req')} className="p-2 rounded-xl bg-black text-[#C5A059]"><Plus className="w-4 h-4" /></button>
                      </div>
                      <ul className="space-y-2">
                        {formJob.requirements?.map((item, idx) => (
                          <li key={idx} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-[10px] font-bold flex items-center justify-between gap-2 uppercase tracking-tight">
                            <span className="truncate">{item}</span>
                            <button type="button" onClick={() => removeItem('req', idx)} className="text-red-500 hover:scale-110"><Trash2 className="w-3 h-3" /></button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 4. Formatting & Visibility */}
                <div className="space-y-6">
                  <div className="flex items-center gap-2 pb-2 border-b-2 border-gray-50">
                    <span className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center text-[10px] font-black">4</span>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Marketing & Priority</h5>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 border-2 border-gray-100">
                      <div>
                        <h6 className="text-[10px] font-black uppercase tracking-widest">Urgent Hiring</h6>
                        <p className="text-[9px] text-gray-400 font-bold">Display URGENT badge and priority placement</p>
                      </div>
                      <button type="button" onClick={() => setFormJob({...formJob, urgent: !formJob.urgent})} className={`w-12 h-6 rounded-full transition-all relative ${formJob.urgent ? 'bg-[#C5A059]' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formJob.urgent ? 'right-1' : 'left-1'}`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 border-2 border-gray-100">
                      <div>
                        <h6 className="text-[10px] font-black uppercase tracking-widest">Featured Job</h6>
                        <p className="text-[9px] text-gray-400 font-bold">Highlight in homepage slideshow</p>
                      </div>
                      <button type="button" onClick={() => setFormJob({...formJob, featured: !formJob.featured})} className={`w-12 h-6 rounded-full transition-all relative ${formJob.featured ? 'bg-[#C5A059]' : 'bg-gray-300'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formJob.featured ? 'right-1' : 'left-1'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-black flex items-center gap-1.5"><ImageIcon className="w-3 h-3 text-[#C5A059]" />Image URL (Unsplash)</label>
                    <input type="text" value={formJob.imageUrl || ''} onChange={(e) => setFormJob({...formJob, imageUrl: e.target.value})} className="w-full px-5 py-3 rounded-2xl bg-gray-50 border-2 border-gray-100 font-bold focus:border-[#C5A059] outline-none" placeholder="https://images.unsplash.com/photo-..." />
                  </div>
                </div>

                <div className="pt-10 flex gap-4 flex-shrink-0">
                  <button type="button" onClick={() => setIsJobModalOpen(false)} className="flex-1 py-4 rounded-2xl border-2 border-gray-100 text-black font-black uppercase tracking-widest hover:border-black transition-all">Discard Changes</button>
                  <button type="submit" className="flex-[2] py-4 rounded-2xl bg-black text-[#C5A059] font-black uppercase tracking-widest hover:bg-[#C5A059] hover:text-black transition-all shadow-2xl flex items-center justify-center gap-2 border-2 border-black">
                    <CheckCircle2 className="w-5 h-5" />
                    {editingJob ? 'Save Final Changes' : 'Publish to Live Site'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
