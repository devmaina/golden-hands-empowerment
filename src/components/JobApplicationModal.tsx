import React, { useState } from 'react';
import { Job, JobApplication } from '../types';
import { 
  X, 
  Send, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  UploadCloud, 
  FileText, 
  ShieldCheck, 
  User, 
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { CONTACT_INFO } from '../data/initialData';

interface JobApplicationModalProps {
  job: Job | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (application: JobApplication) => void;
  theme: 'dark' | 'light';
}

export const JobApplicationModal: React.FC<JobApplicationModalProps> = ({
  job,
  isOpen,
  onClose,
  onSubmitApplication
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submittedAppId, setSubmittedAppId] = useState<string>('');

  // Form State
  const [fullName, setFullName] = useState('');
  const [nationalId, setNationalId] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [county, setCounty] = useState('Nairobi');

  // Step 2 State
  const [passportStatus, setPassportStatus] = useState<'Valid Passport (Ready)' | 'In Progress / Applied' | 'No Passport (Need Guidance)'>('Valid Passport (Ready)');
  const [passportNumber, setPassportNumber] = useState('');
  const [experienceYears, setExperienceYears] = useState('2 Years Experience');
  const [currentOccupation, setCurrentOccupation] = useState('');
  const [educationLevel, setEducationLevel] = useState('KCSE Certificate');

  // Step 3 State
  const [medicalFitnessConfirmed, setMedicalFitnessConfirmed] = useState(true);
  const [readyToTravelIn30Days, setReadyToTravelIn30Days] = useState(true);
  const [coverNote, setCoverNote] = useState('');
  const [resumeFileName, setResumeFileName] = useState<string>('My_Curriculum_Vitae.pdf');
  const [isUploading, setIsUploading] = useState(false);

  if (!isOpen || !job) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setIsUploading(true);
      const file = e.target.files[0];
      setTimeout(() => {
        setResumeFileName(file.name);
        setIsUploading(false);
      }, 700);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `GH-KE-${Math.floor(100000 + Math.random() * 900000)}`;
    
    const newApplication: JobApplication = {
      id: newId,
      jobId: job.id,
      jobTitle: job.title,
      jobCountry: job.country,
      fullName,
      nationalId,
      phone,
      whatsapp: whatsapp || phone,
      email: email || 'applicant@gmail.com',
      dateOfBirth,
      gender,
      county,
      passportStatus,
      passportNumber: passportNumber || 'Pending Submission',
      experienceYears,
      currentOccupation: currentOccupation || job.category,
      educationLevel,
      medicalFitnessConfirmed,
      readyToTravelIn30Days,
      resumeFileName,
      coverNote,
      status: 'Received',
      appliedAt: new Date().toISOString().split('T')[0]
    };

    onSubmitApplication(newApplication);
    setSubmittedAppId(newId);
    setStep(4);
  };

  const kenyanCounties = [
    'Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret / Uasin Gishu', 'Kiambu', 'Machakos', 
    'Kakamega', 'Kilifi', 'Meru', 'Nyeri', 'Kericho', 'Kisii', 'Bungoma', 'Kitui', 'Kajiado', 'Other County'
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl my-8 rounded-2xl border border-slate-200 bg-white text-[#0F172A] shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="bg-[#F8FAFC] p-5 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{job.flag}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-[#0A0A0A] text-[#C5A059]">
                    Official Application
                  </span>
                  <span className="text-xs font-bold text-[#B8860B]">{job.country}</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-[#0F172A] mt-0.5">
                  {job.title}
                </h3>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-500 hover:text-black hover:bg-slate-200 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Stepper Indicator */}
          {step !== 4 && (
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-200 text-xs font-bold">
              <div className={`flex items-center gap-1.5 ${
                step >= 1 ? 'text-[#0F172A]' : 'text-slate-400'
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step >= 1 ? 'bg-[#0A0A0A] text-[#C5A059] font-black' : 'bg-slate-200 text-slate-500'
                }`}>1</span>
                <span>Personal Info</span>
              </div>

              <div className="h-0.5 w-8 bg-slate-200" />

              <div className={`flex items-center gap-1.5 ${
                step >= 2 ? 'text-[#0F172A]' : 'text-slate-400'
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step >= 2 ? 'bg-[#0A0A0A] text-[#C5A059] font-black' : 'bg-slate-200 text-slate-500'
                }`}>2</span>
                <span>Passport & Trade</span>
              </div>

              <div className="h-0.5 w-8 bg-slate-200" />

              <div className={`flex items-center gap-1.5 ${
                step >= 3 ? 'text-[#0F172A]' : 'text-slate-400'
              }`}>
                <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                  step >= 3 ? 'bg-[#0A0A0A] text-[#C5A059] font-black' : 'bg-slate-200 text-slate-500'
                }`}>3</span>
                <span>Review & Submit</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Form Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] flex items-center gap-1.5">
                <User className="w-4 h-4" />
                Step 1: Your Personal & Contact Information
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Official Name (as in ID / Passport) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel Mwangi Kariuki"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    National ID / Alien ID Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 32456789"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Calling Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0712 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    WhatsApp Number (for instant updates) *
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 0712 345 678"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. samuel@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    County of Residence in Kenya *
                  </label>
                  <select
                    value={county}
                    onChange={(e) => setCounty(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  >
                    {kenyanCounties.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Gender *
                  </label>
                  <div className="flex gap-4 pt-1.5">
                    {(['Male', 'Female'] as const).map((g) => (
                      <label key={g} className="flex items-center gap-2 text-xs font-bold cursor-pointer text-slate-700">
                        <input
                          type="radio"
                          name="gender"
                          checked={gender === g}
                          onChange={() => setGender(g)}
                          className="text-[#B8860B] focus:ring-[#C5A059]"
                        />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Year of Birth *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 1996"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:text-black hover:bg-slate-100 transition-colors border border-slate-200"
                >
                  Cancel Application
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (!fullName || !phone) {
                      alert('Please provide your Full Name and Calling Phone number to continue.');
                      return;
                    }
                    setStep(2);
                  }}
                  className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] flex items-center gap-2 hover:bg-black transition-all shadow-md"
                >
                  Continue to Step 2
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] flex items-center gap-1.5">
                <FileText className="w-4 h-4" />
                Step 2: Passport Status & Experience
              </h4>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Kenyan Passport Availability *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      'Valid Passport (Ready)',
                      'In Progress / Applied',
                      'No Passport (Need Guidance)'
                    ].map((status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setPassportStatus(status as any)}
                        className={`p-3 rounded-xl text-xs font-bold text-left border transition-all ${
                          passportStatus === status
                            ? 'bg-[#0A0A0A] text-[#C5A059] border-black shadow-sm'
                            : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#C5A059]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{status}</span>
                          {passportStatus === status && <CheckCircle2 className="w-3.5 h-3.5 text-[#C5A059]" />}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {passportStatus === 'Valid Passport (Ready)' && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Passport Number (e.g. AK123456)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. AK987654"
                      value={passportNumber}
                      onChange={(e) => setPassportNumber(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border uppercase border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Relevant Experience in this Field *
                    </label>
                    <select
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="Fresher / Entry Level (Willing to Learn)">Fresher / Entry Level (Willing to Learn)</option>
                      <option value="1 Year Experience">1 Year Experience</option>
                      <option value="2 Years Experience">2 Years Experience</option>
                      <option value="3-5 Years Experience">3-5 Years Experience</option>
                      <option value="5+ Years Senior Specialist">5+ Years Senior Specialist</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Highest Education / Certification *
                    </label>
                    <select
                      value={educationLevel}
                      onChange={(e) => setEducationLevel(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                    >
                      <option value="KCPE Certificate">KCPE Primary Certificate</option>
                      <option value="KCSE Certificate">KCSE High School Certificate</option>
                      <option value="NITA / TVET Artisan Certificate">NITA / TVET Artisan Certificate</option>
                      <option value="Diploma in Relevant Discipline">Diploma in Relevant Discipline</option>
                      <option value="Bachelor's Degree / BSc Nursing">Bachelor's Degree / BSc Nursing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Current Job / Occupation in Kenya
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Electrician, Hotel Server, Security Guard, Housekeeper, Driver"
                    value={currentOccupation}
                    onChange={(e) => setCurrentOccupation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 transition-colors border border-slate-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Step 1
                </button>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] flex items-center gap-2 hover:bg-black transition-all shadow-md"
                >
                  Proceed to Final Step
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#B8860B] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Step 3: Medical Fitness, CV & Confirmation
              </h4>

              {/* Upload CV Box */}
              <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] text-center space-y-2">
                <UploadCloud className="w-7 h-7 text-[#B8860B] mx-auto" />
                <div className="text-xs font-bold text-slate-700">
                  Upload Your CV / Resume or Certificate (Optional)
                </div>
                <div className="text-[11px] text-slate-500">
                  PDF, DOCX, JPG or PNG (Max 10MB)
                </div>

                <label className="inline-block px-4 py-2 rounded-lg text-xs font-bold bg-[#0A0A0A] text-[#C5A059] hover:bg-black cursor-pointer transition-colors shadow-sm">
                  {isUploading ? 'Attaching file...' : 'Select File from Phone / Computer'}
                  <input
                    type="file"
                    className="hidden"
                    onChange={handleFileUpload}
                    accept=".pdf,.doc,.docx,.jpg,.png"
                  />
                </label>

                {resumeFileName && (
                  <div className="flex items-center justify-center gap-2 text-xs font-bold text-[#B8860B] pt-1">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{resumeFileName} attached</span>
                  </div>
                )}
              </div>

              {/* Mandatory Declarations */}
              <div className="space-y-3 pt-2">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={medicalFitnessConfirmed}
                    onChange={(e) => setMedicalFitnessConfirmed(e.target.checked)}
                    required
                    className="rounded text-[#B8860B] focus:ring-[#C5A059] mt-0.5"
                  />
                  <span className="text-slate-700 leading-snug">
                    I confirm that I am in good physical health and ready to undergo the standardized <strong>GAMCA (Wafid) Medical Examination</strong> in Nairobi.
                  </span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer text-xs">
                  <input
                    type="checkbox"
                    checked={readyToTravelIn30Days}
                    onChange={(e) => setReadyToTravelIn30Days(e.target.checked)}
                    required
                    className="rounded text-[#B8860B] focus:ring-[#C5A059] mt-0.5"
                  />
                  <span className="text-slate-700 leading-snug">
                    I understand Golden Hands Empowerment Ltd operates under a strict <strong>Zero Exploitation & KAPEA 20-Year Ethical Charter</strong>, guaranteeing no illegal wage deductions.
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Additional Note / Message to Recruitment Officer (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Mention any specific certifications, preferred GCC city, or trade test scores..."
                  value={coverNote}
                  onChange={(e) => setCoverNote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs border border-slate-300 bg-[#F8FAFC] text-slate-900 focus:outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 flex items-center gap-1.5 transition-colors border border-slate-200"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to Step 2
                </button>

                <button
                  type="submit"
                  className="px-7 py-3 rounded-xl font-extrabold text-xs uppercase tracking-widest bg-[#0A0A0A] text-[#C5A059] hover:bg-black shadow-md flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Submit Application (Free)
                </button>
              </div>
            </form>
          )}

          {step === 4 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#0A0A0A] text-[#C5A059] flex items-center justify-center mx-auto border-2 border-[#C5A059] shadow-md">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div>
                <span className="px-3.5 py-1 rounded-full text-xs font-black bg-[#0A0A0A] text-[#C5A059]">
                  Ref ID: {submittedAppId}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-[#0F172A] mt-3">
                  Application Successfully Received!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto mt-1 leading-relaxed">
                  Congratulations <strong>{fullName || 'Candidate'}</strong>. Your application for <strong>{job.title}</strong> ({job.country}) has been registered in the Golden Hands verified recruitment database.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs text-slate-700 text-left space-y-2 max-w-lg mx-auto">
                <div className="font-bold text-[#0F172A]">Next Steps:</div>
                <p>1. Our Candidate Welfare Admin will review your documents within 24-48 hours.</p>
                <p>2. You will receive an SMS and WhatsApp invitation for physical interview / trade test at View Park Towers, 26th Floor, Nairobi.</p>
                <p>3. Keep your original Kenyan ID and Passport ready.</p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <a
                  href={`https://wa.me/254700394595?text=Hello%2C%20I%20have%20submitted%20my%20application%20Ref%3A%20${submittedAppId}%20for%20the%20${encodeURIComponent(job.title)}%20position%20in%20${encodeURIComponent(job.country)}.%20Kindly%20confirm%20receipt.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-[#0A0A0A] hover:bg-black text-[#C5A059] flex items-center gap-2 shadow-md"
                >
                  <MessageSquare className="w-4 h-4" />
                  Instant WhatsApp Confirmation
                </a>

                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800"
                >
                  Close Window
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
