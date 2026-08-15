export interface Job {
  id: string;
  title: string;
  category: 'Hospitality' | 'Healthcare' | 'Skilled Trades' | 'Security' | 'Domestic & Housekeeping' | 'Construction & Engineering' | 'Logistics & Drivers' | 'Customer Service' | 'Agriculture & Food Processing' | 'Technical & IT';
  country: string;
  countryCode: string;
  flag: string;
  city: string;
  salary: string;
  salaryKES: string;
  currency: string;
  positionsOpen: number;
  contractDuration: string;
  workingHours: string;
  accommodation: 'Provided (Free)' | 'Allowance Provided';
  transportation: 'Provided (Free)' | 'Allowance Provided';
  medicalInsurance: 'Full GCC Coverage Included' | 'Provided by Employer' | 'National Health Coverage';
  airTicket: 'Free Return Ticket' | 'Biennial Flight Included' | 'Employer Sponsored';
  visaStatus: 'Free Employment Visa by Employer' | 'Guaranteed Work Permit' | 'Verified Work Visa';
  medicalGamcaFee: string;
  commissionNotice: string;
  experienceRequired: string;
  educationRequired: string;
  genderPreference?: 'Male' | 'Female' | 'Any';
  urgent: boolean;
  featured: boolean;
  postedDate: string;
  deadline: string;
  employerName: string;
  description: string;
  imageUrl?: string;
  responsibilities: string[];
  requirements: string[];
  benefits: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  jobCountry: string;
  fullName: string;
  nationalId: string;
  phone: string;
  whatsapp: string;
  email: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  county: string;
  passportStatus: 'Valid Passport (Ready)' | 'In Progress / Applied' | 'No Passport (Need Guidance)';
  passportNumber?: string;
  experienceYears: string;
  currentOccupation: string;
  educationLevel: string;
  medicalFitnessConfirmed: boolean;
  readyToTravelIn30Days: boolean;
  resumeFileName?: string;
  coverNote?: string;
  status: 'Received' | 'Interview Shortlist' | 'Medical Screening' | 'Visa Processing' | 'Approved & Deployed';
  appliedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  companyOrLocation: string;
  country: string;
  flag: string;
  type: 'employee' | 'employer';
  yearPlaced: string;
  avatar: string;
  rating: number;
  headline: string;
  quote: string;
  verified: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  featuredImage: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  title: string;
  department: string;
  phone: string;
  email: string;
  bio: string;
  photo: string;
  experience: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Candidates & Process' | 'Visa & Medical' | 'Fees & Transparency' | 'Gulf Living & Rights' | 'Employers & Manpower';
}

export interface EmployerInquiry {
  id: string;
  companyName: string;
  contactPerson: string;
  designation: string;
  country: string;
  city: string;
  email: string;
  phone: string;
  sector: string;
  workersNeeded: number;
  targetDeploymentMonth: string;
  rolesDescription: string;
  createdAt: string;
}

export interface TalentPoolSubmission {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  preferredCountry: string;
  preferredCategory: string;
  passportReady: boolean;
  experienceYears: string;
  submittedAt: string;
}
