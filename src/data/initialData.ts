import { Job, Testimonial, BlogPost, TeamMember, FAQItem, JobApplication, EmployerInquiry, TalentPoolSubmission } from '../types';

export const INITIAL_JOBS: Job[] = [
  {
    id: 'job-uae-01',
    title: 'Hospitality & Executive Banquet Server',
    category: 'Hospitality',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    flag: '🇦🇪',
    city: 'Dubai (Downtown Luxury Hotels)',
    salary: '3,800 AED / Month',
    salaryKES: 'Approx. KES 135,000 / Month',
    currency: 'AED',
    positionsOpen: 25,
    contractDuration: '2 Years (Renewable)',
    workingHours: '8 Hours / Day (6 Days / Week) + Overtime Pay',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (Standard GAMCA approved clinic in Nairobi)',
    commissionNotice: 'KAPEA Regulated Standard Processing Fee - Zero deductions from monthly salary guaranteed',
    experienceRequired: '1-3 Years hospitality or food & beverage experience in Kenya or East Africa',
    educationRequired: 'KCSE Certificate or Diploma in Hospitality / Catering',
    genderPreference: 'Any',
    urgent: true,
    featured: true,
    postedDate: '2026-08-10',
    deadline: '2026-09-05',
    employerName: 'Emirates Luxury Hospitality Group (Dubai)',
    imageUrl: 'https://images.unsplash.com/photo-1578474846511-04ba529f0b88?auto=format&fit=crop&w=800&q=80',
    description: 'We are seeking passionate hospitality professionals and banquet servers for 5-star hotel properties across Dubai Marina and Downtown Dubai. Exceptional tips, tax-free earnings, and duty meals included.',
    responsibilities: [
      'Deliver premium table service during corporate banquets, high-end dinners, and royal conferences.',
      'Assist guest relations, VIP protocol, and maintain highest hygiene standards.',
      'Coordinate with culinary chefs for precision food delivery and guest satisfaction.',
      'Participate in professional Dubai hospitality career development programs.'
    ],
    requirements: [
      'Valid Kenyan Passport or ready to acquire within 2 weeks.',
      'Fluent spoken and written English; basic Arabic greetings is an added advantage.',
      'Clean Certificate of Good Conduct from DCI Kenya.',
      'Passed GAMCA GCC medical fitness examination.'
    ],
    benefits: [
      'Free air-conditioned shared accommodation with WiFi and swimming pool access.',
      'Free 3 daily meals in staff cafeteria.',
      'Annual 30 days paid annual leave + free biennial return flight to Nairobi.',
      'Overtime allowance calculated at 1.25x - 1.5x basic wage rate.'
    ]
  },
  {
    id: 'job-ksa-02',
    title: 'Certified Electrician & MEP Technician',
    category: 'Skilled Trades',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    flag: '🇸🇦',
    city: 'Riyadh & Jeddah (NEOM Infrastructure)',
    salary: '4,500 SAR / Month',
    salaryKES: 'Approx. KES 155,000 / Month',
    currency: 'SAR',
    positionsOpen: 40,
    contractDuration: '2 Years (Renewable)',
    workingHours: '8 Hours / Day + Paid Overtime',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'Zero Illegal Brokerage - Ministry of Labour & KAPEA Compliant Contract',
    experienceRequired: '2+ Years commercial or residential electrical wiring experience',
    educationRequired: 'NITA / KNEC Certificate in Electrical Installation (Grade III / II / I)',
    genderPreference: 'Male',
    urgent: true,
    featured: true,
    postedDate: '2026-08-08',
    deadline: '2026-08-30',
    employerName: 'World Broker Riyadh National Recruitment & Contracting',
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=800&q=80',
    description: 'Urgent demand for skilled Kenyan electrical and mechanical technicians for flagship development and commercial projects across Riyadh and the Red Sea corridor. Free tooling, PPE, and full site welfare provided.',
    responsibilities: [
      'Install, maintain, and troubleshoot electrical wiring, control panels, circuit breakers, and conduit systems.',
      'Read electrical schematics and blueprints for major infrastructure complexes.',
      'Perform regular safety inspections in compliance with Saudi SASO electrical standards.',
      'Work alongside international engineering supervisors.'
    ],
    requirements: [
      'Valid Kenyan passport with minimum 1-year validity.',
      'NITA / TVET Artisan or Craft Certificate in Electrical Wireman.',
      'GAMCA medical certificate showing fit to work.',
      'Good physical fitness and ability to work in warm climate.'
    ],
    benefits: [
      'Fully equipped company accommodation camps with sports facilities.',
      'Free company transportation to and from job sites.',
      'Complete safety equipment & toolsets supplied on day 1.',
      'Full health and emergency medical insurance in Saudi Arabia.'
    ]
  },
  {
    id: 'job-qat-03',
    title: 'Staff Registered Nurse & Care Specialist',
    category: 'Healthcare',
    country: 'Qatar',
    countryCode: 'QA',
    flag: '🇶🇦',
    city: 'Doha (Private Hospitals & Specialized Clinics)',
    salary: '7,200 QAR / Month',
    salaryKES: 'Approx. KES 255,000 / Month',
    currency: 'QAR',
    positionsOpen: 15,
    contractDuration: '2 Years (Renewable with End of Service Gratuity)',
    workingHours: '48 Hours / Week (Shift based with generous off-duty rotas)',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'Official KAPEA Licensed Processing - 100% Tax-free Salary Remittances',
    experienceRequired: 'Minimum 2 Years clinical nursing experience in Kenya',
    educationRequired: 'Diploma or BSc in Nursing (NCK Registered)',
    genderPreference: 'Any',
    urgent: false,
    featured: true,
    postedDate: '2026-08-12',
    deadline: '2026-09-15',
    employerName: 'Qatar PetroStaff Health & Private Medical Consortium',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    description: 'Golden Hands Empowerment Ltd has been exclusively contracted to recruit qualified Kenyan nurses for leading private healthcare networks in Doha. Qatar Prometric exam prep and license transfer guidance provided by our welfare team.',
    responsibilities: [
      'Provide compassionate, evidence-based bedside nursing and patient care.',
      'Administer intravenous medications, monitor vital metrics, and maintain electronic medical records.',
      'Collaborate with multi-national medical consultants and surgical teams.',
      'Ensure strict infection control and patient safety protocols.'
    ],
    requirements: [
      'Valid Nursing Council of Kenya (NCK) License in good standing.',
      'Degree or Diploma in Nursing (KRCHN / BScN).',
      'Minimum 2 years verified hospital clinical experience.',
      'Clean background check and ready for Qatar Dataflow credential verification.'
    ],
    benefits: [
      'Furnished luxury single or twin studio apartment in Doha.',
      'Generous paid annual leave (30-40 calendar days).',
      'Annual round-trip air ticket to Nairobi.',
      'Full assistance with Qatar Ministry of Public Health (QCHP) licensing.'
    ]
  },
  {
    id: 'job-uae-04',
    title: 'Aviation & Mall Security Officer',
    category: 'Security',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    flag: '🇦🇪',
    city: 'Abu Dhabi & Dubai',
    salary: '3,200 AED / Month',
    salaryKES: 'Approx. KES 115,000 / Month',
    currency: 'AED',
    positionsOpen: 50,
    contractDuration: '2 Years (Renewable)',
    workingHours: '12-Hour Rotational Shifts (Including 1-2 Rest Days per week)',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'Transparent fee structure - PSIRA/NPS prior background is a strong plus',
    experienceRequired: 'Prior security, military, NYS, or high-level customer safety background',
    educationRequired: 'KCSE Certificate (Grade D+ and above preferred)',
    genderPreference: 'Any',
    urgent: true,
    featured: true,
    postedDate: '2026-08-11',
    deadline: '2026-09-02',
    employerName: 'Alysr Alalami Recruitment & Gulf Guard Security UAE',
    imageUrl: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
    description: 'High demand for disciplined Kenyan security personnel for luxury shopping malls, diplomatic residences, and Abu Dhabi international aviation facilities. SIRA / ASSD training provided upon arrival.',
    responsibilities: [
      'Monitor access control points, CCTV surveillance systems, and visitor logs.',
      'Conduct scheduled foot patrols and respond swiftly to fire alarms or perimeter alerts.',
      'Assist international tourists and mall patrons with polite, professional customer service.',
      'Write daily incident reports and maintain strict protocol compliance.'
    ],
    requirements: [
      'Minimum height: 5ft 8in (Male) / 5ft 4in (Female).',
      'No visible tattoos on face, neck, or hands.',
      'Clean DCI Certificate of Good Conduct.',
      'NYS (National Youth Service) alumni are strongly encouraged to apply.'
    ],
    benefits: [
      'Free SIRA / ASSD Security license certification sponsored by employer.',
      'Free modern company accommodation with air conditioning and laundry.',
      'Free uniforms, safety boots, and tactical duty gear.',
      'Overtime allowance and annual performance bonus.'
    ]
  },
  {
    id: 'job-kwt-05',
    title: 'Heavy Commercial Truck & Trailer Driver',
    category: 'Logistics & Drivers',
    country: 'Kuwait',
    countryCode: 'KW',
    flag: '🇰🇼',
    city: 'Kuwait City & Shuwaikh Port',
    salary: '260 KWD / Month',
    salaryKES: 'Approx. KES 110,000 / Month',
    currency: 'KWD',
    positionsOpen: 30,
    contractDuration: '2 Years (Renewable)',
    workingHours: 'Standard freight route shifts with trip allowances',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'Free Kuwait driving license conversion training included',
    experienceRequired: '3+ Years heavy commercial driving in Kenya (Class A / B / C / E)',
    educationRequired: 'KCSE Certificate or equivalent literacy',
    genderPreference: 'Male',
    urgent: false,
    featured: false,
    postedDate: '2026-08-09',
    deadline: '2026-09-10',
    employerName: 'Kuwait Logistics & Cold Storage Transporters',
    imageUrl: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80',
    description: 'Opportunity for experienced Kenyan heavy commercial drivers to operate modern Volvo & Mercedes Actros fleet transporting refrigerated food goods and shipping containers across Kuwait.',
    responsibilities: [
      'Operate heavy articulated trucks safely following Kuwait traffic laws.',
      'Conduct daily pre-trip fluid checks, tire pressure, and cargo restraint audits.',
      'Coordinate with logistics dispatch via onboard GPS communication systems.',
      'Maintain vehicle cleanliness and report maintenance needs promptly.'
    ],
    requirements: [
      'Valid Kenyan Driving License with Class BCE or CE endorsements.',
      'Zero fatal accident record in the past 3 years.',
      'Good eyesight and passed GCC medical test.',
      'Passport valid for at least 18 months.'
    ],
    benefits: [
      'Trip-based incentive bonuses averaging an extra 40-70 KWD monthly.',
      'Free accommodation in drivers compound with kitchen & recreational amenities.',
      'Free medical card covering outpatient and hospital needs.',
      'Free return ticket to Kenya every 2 years.'
    ]
  },
  {
    id: 'job-ksa-06',
    title: 'Executive Housekeeper & Villa Supervisor',
    category: 'Domestic & Housekeeping',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    flag: '🇸🇦',
    city: 'Riyadh & Dammam',
    salary: '2,200 SAR - 2,800 SAR / Month',
    salaryKES: 'Approx. KES 76,000 - 97,000 / Month (Net Savings)',
    currency: 'SAR',
    positionsOpen: 60,
    contractDuration: '2 Years (Renewable)',
    workingHours: 'Regular household shift with rest intervals and weekly off',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi - often subsidized)',
    commissionNotice: 'Zero recruitment fee for domestic worker categories per bilateral labor agreement',
    experienceRequired: '0-2 Years housekeeping, babysitting, or home management experience',
    educationRequired: 'Primary or Secondary School Certificate (Able to communicate)',
    genderPreference: 'Female',
    urgent: true,
    featured: true,
    postedDate: '2026-08-14',
    deadline: '2026-09-30',
    employerName: 'Verified VIP Family Residences through World Broker Riyadh',
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80',
    description: 'Golden Hands Empowerment Ltd guarantees 100% safe, verified VIP family placements with 24/7 dedicated welfare officer check-ins, direct embassy registration, and direct mobile phone access throughout the contract.',
    responsibilities: [
      'Perform light housekeeping, laundry, wardrobe organization, and room tidying.',
      'Assist in kitchen prep, dining table arrangement, and family child care assistance.',
      'Maintain home cleanliness and operate modern household appliances.',
      'Communicate respectfully and follow household security guidelines.'
    ],
    requirements: [
      'Kenyan female aged 21 - 42 years.',
      'Valid Kenyan passport.',
      'Good physical health verified through GAMCA medical center.',
      'Willingness to undertake our 5-day pre-departure cultural and language orientation.'
    ],
    benefits: [
      '100% Free food, private room with attached bathroom, WiFi, and toiletries.',
      'Free smartphone SIM card provided on arrival to stay in touch with family in Kenya.',
      'Direct monthly bank transfer (zero delayed salaries monitored by Musaned portal).',
      'Golden Hands 24/7 dedicated Kenyan Welfare Officer stationed in Riyadh.'
    ]
  },
  {
    id: 'job-omn-07',
    title: 'Civil Construction Foreman & Site Supervisor',
    category: 'Construction & Engineering',
    country: 'Oman',
    countryCode: 'OM',
    flag: '🇴🇲',
    city: 'Muscat & Salalah',
    salary: '450 OMR / Month',
    salaryKES: 'Approx. KES 150,000 / Month',
    currency: 'OMR',
    positionsOpen: 12,
    contractDuration: '2 Years (Renewable)',
    workingHours: '8 Hours / Day + Site Overtime',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'Official KAPEA regulated overseas work placement',
    experienceRequired: '3+ Years construction site supervision experience',
    educationRequired: 'Diploma or Higher Diploma in Civil Engineering / Building Construction',
    genderPreference: 'Male',
    urgent: false,
    featured: false,
    postedDate: '2026-08-07',
    deadline: '2026-09-08',
    employerName: 'Muscat Royal Engineering & Infrastructure LLC',
    imageUrl: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80',
    description: 'Supervise multi-disciplinary construction teams on commercial and residential building developments in Muscat. Manage daily labour logs, material deliveries, and safety standard compliance.',
    responsibilities: [
      'Coordinate daily work schedules for masons, steel fixers, carpenters, and plant operators.',
      'Ensure execution strictly adheres to architectural blueprints and structural engineering drawings.',
      'Enforce strict zero-harm site HSE (Health, Safety & Environment) regulations.',
      'Prepare weekly progress milestone reports for project managers.'
    ],
    requirements: [
      'Diploma in Civil Engineering or Building Technology from a recognized Kenyan institution.',
      'Demonstrated leadership managing crews of 20+ artisans.',
      'Proficiency in reading technical blueprints.',
      'Valid passport and clean medical fitness record.'
    ],
    benefits: [
      'Furnished air-conditioned staff accommodation.',
      'Site utility vehicle provided for company duties.',
      'Paid annual leave + return flight ticket to Kenya.',
      'End of service gratuity equivalent to 15 days basic wage per completed year.'
    ]
  },
  {
    id: 'job-bhr-08',
    title: 'Barista & Specialty Cafe Supervisor',
    category: 'Hospitality',
    country: 'Bahrain',
    countryCode: 'BH',
    flag: '🇧🇭',
    city: 'Manama (Seef & Amwaj Islands)',
    salary: '320 BHD / Month',
    salaryKES: 'Approx. KES 110,000 / Month + Cash Tips',
    currency: 'BHD',
    positionsOpen: 20,
    contractDuration: '2 Years (Renewable)',
    workingHours: '9 Hours / Day (Including 1-hour meal break)',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'Full GCC Coverage Included',
    airTicket: 'Free Return Ticket',
    visaStatus: 'Free Employment Visa by Employer',
    medicalGamcaFee: 'KES 12,000 (GAMCA Nairobi)',
    commissionNotice: 'KAPEA licensed placement - Zero hidden payroll deductions',
    experienceRequired: '1-2 Years espresso machine operation and latte art experience',
    educationRequired: 'KCSE Certificate or Barista Training Certificate',
    genderPreference: 'Any',
    urgent: true,
    featured: true,
    postedDate: '2026-08-13',
    deadline: '2026-09-18',
    employerName: 'Bahrain Gourmet Artisan Roastery Group',
    imageUrl: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80',
    description: 'Exciting opening for dynamic Kenyan baristas to craft specialty espresso drinks, pour-overs, and pastries in trendy lifestyle cafes across Manama. Vibrant international team and generous tip culture.',
    responsibilities: [
      'Operate high-end commercial espresso machines (La Marzocco, Slayer) and grinders.',
      'Pour latte art designs with speed and artistic precision during peak cafe hours.',
      'Manage inventory of specialty coffee beans, dairy, syrups, and packaging.',
      'Deliver friendly, personalized customer service to expat and local clientele.'
    ],
    requirements: [
      'Demonstrated barista skills with knowledge of milk steaming and coffee extraction.',
      'Warm personality, energetic work ethic, and fluent English speaking skills.',
      'Clean hygiene and grooming standards.',
      'Valid passport with at least 1 year validity.'
    ],
    benefits: [
      'Free apartment housing with swimming pool and gym access in Manama.',
      'Daily meal allowance and unlimited specialty coffee during shift.',
      'Generous customer tips distributed weekly in cash.',
      'Annual flight ticket to Nairobi and full medical insurance.'
    ]
  },
  {
    id: 'job-uk-09',
    title: 'Senior Healthcare Assistant & Residential Care Lead',
    category: 'Healthcare',
    country: 'United Kingdom',
    countryCode: 'GB',
    flag: '🇬🇧',
    city: 'London & Manchester Care Hubs',
    salary: '£2,100 GBP / Month',
    salaryKES: 'Approx. KES 340,000 / Month',
    currency: 'GBP',
    positionsOpen: 10,
    contractDuration: '3 Years (Health & Care Worker Visa Route)',
    workingHours: '37.5 Hours / Week + Paid Enhancements',
    accommodation: 'Allowance Provided',
    transportation: 'Provided (Free)',
    medicalInsurance: 'National Health Coverage',
    airTicket: 'Employer Sponsored',
    visaStatus: 'Verified Work Visa',
    medicalGamcaFee: 'TB Certificate & UKVI Medical in Nairobi',
    commissionNotice: 'Strict UK Code of Practice Compliant - Direct NHS Trust / Care Group Sponsorship',
    experienceRequired: '2+ Years formal patient care or nursing home experience in Kenya',
    educationRequired: 'Diploma / Certificate in Community Health / Nursing / Caregiving',
    genderPreference: 'Any',
    urgent: true,
    featured: true,
    postedDate: '2026-08-14',
    deadline: '2026-09-25',
    employerName: 'UK Care Alliance & NHS Partner Network',
    imageUrl: 'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80',
    description: 'International career pathway for skilled Kenyan healthcare assistants to support elderly and specialized recovery residents across accredited residential facilities in England.',
    responsibilities: [
      'Provide daily personal care, medication assistance, and mobility support.',
      'Document care plans and report vital changes to nursing team leaders.',
      'Create a warm, dignified, and safe living atmosphere for residents.'
    ],
    requirements: [
      'IELTS / OET UKVI English competency or recognized exempt training.',
      'Certificate of Good Conduct and international police vetting.',
      'Genuine passion for patient dignity and empathy.'
    ],
    benefits: [
      'UK Certificate of Sponsorship (CoS) provided.',
      'NHS healthcare coverage for employee throughout visa term.',
      'Paid overtime, pension contributions, and 28 days statutory holiday.'
    ]
  },
  {
    id: 'job-pol-10',
    title: 'Automated Logistics & Warehouse Fulfillment Specialist',
    category: 'Logistics & Drivers',
    country: 'Poland (EU Corridor)',
    countryCode: 'PL',
    flag: '🇵🇱',
    city: 'Warsaw & Wroclaw Distribution Centers',
    salary: '6,200 PLN / Month',
    salaryKES: 'Approx. KES 195,000 / Month',
    currency: 'PLN',
    positionsOpen: 25,
    contractDuration: '2 Years (Renewable EU Work Permit)',
    workingHours: '8-Hour Rotating Shifts (5 Days / Week)',
    accommodation: 'Provided (Free)',
    transportation: 'Provided (Free)',
    medicalInsurance: 'National Health Coverage',
    airTicket: 'Employer Sponsored',
    visaStatus: 'Verified Work Visa',
    medicalGamcaFee: 'Standard European Visa Medical',
    commissionNotice: 'Bilateral EU Polish Labour Permit Framework - Legal Voivodeship Work Authorization',
    experienceRequired: '1+ Year inventory, sorting, forklift, or warehouse handling experience',
    educationRequired: 'KCSE Certificate or equivalent vocational background',
    genderPreference: 'Any',
    urgent: false,
    featured: true,
    postedDate: '2026-08-11',
    deadline: '2026-09-20',
    employerName: 'EuroTrans Logistics Poland Sp. z o.o.',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
    description: 'Direct European employment for energetic Kenyan candidates in modern automated e-commerce fulfillment hubs with subsidized meals, company apartments, and Schengen visa privileges.',
    responsibilities: [
      'Pick, scan, and pack outgoing orders using handheld digital inventory scanners.',
      'Operate pallet jacks and assist container loading with safety compliance.',
      'Collaborate with international logistics leads.'
    ],
    requirements: [
      'Basic English communication skills.',
      'Physical stamina for warehouse shift operations.',
      'Clean background check and valid Kenyan passport.'
    ],
    benefits: [
      'Official European National Work Visa (Type D) sponsored.',
      'Free shared company apartments with heating and high-speed internet.',
      'Free daily shuttle to distribution center.'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [

  {
    id: 'test-01',
    name: 'Faith Chebet Mutai',
    role: 'Senior ICU Nurse',
    companyOrLocation: 'Al-Ahli Medical Complex, Doha',
    country: 'Qatar',
    flag: '🇶🇦',
    type: 'employee',
    yearPlaced: 'Placed in 2024 (2+ Years Abroad)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    headline: 'From Eldoret to Doha – 100% Honest Process with Golden Hands',
    quote: 'Golden Hands Empowerment Ltd changed my life. After hearing horror stories about rogue agents, Golden Hands was totally transparent from day one. They handled my Qatar Dataflow, visa, and GAMCA medical with zero bribes. Today I earn over KES 250,000 monthly and support my family back home in Kenya with dignity.',
    verified: true
  },
  {
    id: 'test-02',
    name: 'Eng. Tariq Al-Ghamdi',
    role: 'HR & Manpower Director',
    companyOrLocation: 'World Broker Riyadh National Recruitment & Contracting',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    type: 'employer',
    yearPlaced: 'Partnering for 8+ Years',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    headline: 'Highest Discipline & Technical Skill in Kenyan Manpower',
    quote: 'We have sourced more than 1,200 technicians, drivers, and site supervisors from Golden Hands Empowerment Ltd in Nairobi. Mr. Abbas Funguti and his team conduct rigorous pre-vetting and skills testing. Their candidates arrive with exceptional work ethic, good English, and ready to contribute from day one.',
    verified: true
  },
  {
    id: 'test-03',
    name: 'Brian Omondi Otieno',
    role: 'Lead MEP Electrician',
    companyOrLocation: 'Luxury Resort Projects, Riyadh',
    country: 'Saudi Arabia',
    flag: '🇸🇦',
    type: 'employee',
    yearPlaced: 'Placed in 2023 (3 Years in Gulf)',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    headline: 'No Salary Deductions, Free Visa & Real Contract Terms',
    quote: 'What was written in my Kenyan offer letter was exactly what I found in Saudi Arabia. My accommodation is air-conditioned, salary hits my Al Rajhi bank card on the 28th of every month without fail, and the Golden Hands welfare team in Nairobi still checks up on me on WhatsApp.',
    verified: true
  },
  {
    id: 'test-04',
    name: 'Maryam Bint Sultan',
    role: 'Hospitality Talent Acquisition Head',
    companyOrLocation: 'Emirates Grand Hotel & Resorts, Dubai',
    country: 'United Arab Emirates',
    flag: '🇦🇪',
    type: 'employer',
    yearPlaced: 'Partnering for 6+ Years',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    headline: 'A Trusted Kenyan KAPEA Partner with Zero Exploitation Policy',
    quote: 'In our 5-star Dubai properties, guest satisfaction is paramount. Golden Hands consistently sends us well-spoken, warm, and highly professional Kenyan banquet staff and front-office talent. Their 20 years of KAPEA compliance is why we trust them exclusively in East Africa.',
    verified: true
  },
  {
    id: 'test-05',
    name: 'Mercy Wanjiku Kamau',
    role: 'Barista & Cafe Supervisor',
    companyOrLocation: 'The Palm Coffee Co., Manama',
    country: 'Bahrain',
    flag: '🇧🇭',
    type: 'employee',
    yearPlaced: 'Placed in 2025',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    rating: 5,
    headline: 'Safe travel, friendly team, and quick visa processing!',
    quote: 'Madam Wangui Njoki at Golden Hands walked me through every step when I had doubts about traveling to Bahrain. From document attestation to boarding my Emirates flight at JKIA, they held my hand. I am building a house in Nakuru today thanks to this opportunity!',
    verified: true
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-01',
    name: 'Abbas Funguti',
    role: 'Chief Executive Officer & Founder',
    title: 'CEO / Managing Director',
    department: 'Executive Leadership & International Bilateral Relations',
    phone: '+254 721 514 222',
    email: 'goldenhandsempowerment@gmail.com',
    bio: 'With over 20 years of distinguished leadership in overseas recruitment and human capital deployment, Abbas Funguti has forged robust diplomatic and commercial partnerships across Saudi Arabia, UAE, Qatar, and Bahrain. Champion of ethical recruitment, KAPEA compliance, and worker welfare protections.',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    experience: '20+ Years KAPEA Member'
  },
  {
    id: 'team-02',
    name: 'Wangui Njoki',
    role: 'Executive Secretary & Head of Candidate Welfare',
    title: 'Secretary / Executive Administrator',
    department: 'Candidate Relations, Onboarding & Documentation',
    phone: '+254 700 394 595',
    email: 'mathaozand007@gmail.com',
    bio: 'Wangui Njoki coordinates the daily administrative pulse of Golden Hands Empowerment Ltd. She oversees candidate document attestation, GAMCA medical bookings, pre-departure orientations, and maintains 24/7 communications with Kenyan workers stationed across the Gulf.',
    photo: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80',
    experience: '12+ Years Overseas Placement Administration'
  },
  {
    id: 'team-03',
    name: 'Rashid Omar Al-Husseini',
    role: 'Gulf Regional Relations & Liaison Officer',
    title: 'Middle East Operations Director',
    department: 'Gulf Employer Relations (Riyadh & Dubai)',
    phone: '+254 712 345 678',
    email: 'info@goldenhands.org',
    bio: 'Stationed between Nairobi and the GCC capitals, Rashid manages employer quota agreements, verifies workplace conditions, enforces labor contract terms, and ensures zero delayed salary policies with partner firms.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    experience: '15+ Years Gulf Labour Management'
  },
  {
    id: 'team-04',
    name: 'Grace Achieng Omondi',
    role: 'Legal Compliance & NEA Officer',
    title: 'Legal Counsel & Labor Standards Lead',
    department: 'Legal Compliance & Bilateral Agreements',
    phone: '+254 717 186 382',
    email: 'Mathaozand@yahoo.com',
    bio: 'Grace ensures every placement strictly satisfies Kenya Ministry of Labour guidelines, National Employment Authority (NEA) vetting, and foreign embassy legal attestation with zero room for illegal broker exploitation.',
    photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    experience: '10+ Years Labor Law & Immigration'
  }
];

export const GULF_PARTNERS = [
  { name: 'World Broker Riyadh National Recruitment', country: 'Saudi Arabia', city: 'Riyadh', badge: 'Tier 1 Govt Licensed' },
  { name: 'Alysr Alalami Recruitment Agency', country: 'United Arab Emirates', city: 'Dubai', badge: 'MOHRE Approved' },
  { name: 'Qatar PetroStaff Health & Manpower', country: 'Qatar', city: 'Doha', badge: 'MoI Accredited' },
  { name: 'Kuwait Care & Technical Workforce LLC', country: 'Kuwait', city: 'Kuwait City', badge: 'Public Authority for Manpower' },
  { name: 'Emirates Facilities & Hospitality Group', country: 'United Arab Emirates', city: 'Abu Dhabi', badge: '5-Star Consortium' },
  { name: 'Muscat Royal Logistics & Infrastructure', country: 'Oman', city: 'Muscat', badge: 'Ministry of Labour Certified' },
  { name: 'Bahrain Apex Manpower & Contracting', country: 'Bahrain', city: 'Manama', badge: 'LMRA Licensed' }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    slug: 'complete-guide-to-gamca-medical-exam-nairobi',
    title: 'Complete 2026 Guide to GAMCA (Wafid) Medical Fitness in Kenya',
    excerpt: 'Step-by-step instructions on booking your GCC medical examination in Nairobi, required documents, fee structures, and how to prepare for test day.',
    content: `Traveling to Gulf countries like Saudi Arabia, UAE, Qatar, Oman, Kuwait, or Bahrain requires all foreign employees to undergo a standardized GCC Approved Medical Centers Association (GAMCA, now Wafid) health screening.

### What is the GAMCA Medical?
The GAMCA medical examination ensures you are free from communicable diseases, have good cardiovascular fitness, and possess a clean physical report for your chosen job role.

### Step 1: Pre-Registration on the Official Wafid Portal
Never pay unverified agents for medical slips. Golden Hands Empowerment Ltd assists candidates with generating official appointment slips at accredited centers located in Nairobi CBD and Upperhill.

### Step 2: Key Tests Conducted
- **Chest X-Ray**: Screens for active tuberculosis or pulmonary lesions.
- **Blood Screening**: Tests for Hepatitis B, Hepatitis C, HIV, and blood grouping.
- **Visual Acuity & Color Blindness**: Especially important for drivers, electricians, and security roles.
- **General Physical & Blood Pressure**: Routine check-up.

### Step 3: Important Tips Before Test Day
- Drink plenty of water in the 48 hours prior.
- Avoid heavy fatty foods or alcohol.
- Ensure your passport has at least 6 months validity.
- Golden Hands welfare counselors guide you throughout the clinic visit to ensure calm and confident presentation.`,
    author: 'Wangui Njoki',
    authorRole: 'Head of Candidate Welfare & Documentation',
    date: 'August 12, 2026',
    readTime: '5 min read',
    category: 'Medical & Readiness',
    tags: ['GAMCA', 'Medical Test', 'Nairobi Clinics', 'Wafid'],
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post-02',
    slug: 'kenyan-worker-rights-in-saudi-arabia-uae',
    title: 'Understanding Your Legal Rights Under UAE & Saudi Labor Laws',
    excerpt: 'Know your rights: Working hours, overtime calculations, free medical coverage, end-of-service gratuity, and how bilateral agreements protect you.',
    content: `At Golden Hands Empowerment Ltd, our foundational pillar is **Zero Exploitation**. Over our 20 years of active licensing with the Kenya Association of Private Employment Agencies (KAPEA), we ensure every candidate knows their legal protections before boarding their flight.

### 1. Wage Protection System (WPS) & Digital Contracts
Both Saudi Arabia (via the Qiwa/Musaned systems) and UAE (via MOHRE Wage Protection System) mandate that salaries must be deposited directly into the employee’s local bank account or payroll card. Employer deductions from basic salaries are strictly forbidden under the law.

### 2. Maximum Working Hours & Overtime
Standard working hours across Gulf nations are 8 hours per day (48 hours per week). Any additional time must be compensated at overtime rates ranging between 125% to 150% of the basic hourly wage.

### 3. Healthcare & Accommodation Standards
Employers are legally required to provide approved medical insurance covering doctor visits, hospitalization, and emergencies, as well as air-conditioned accommodation with potable water and sanitary amenities.

### 4. Golden Hands 24/7 Welfare Hotline
If any candidate encounters discrepancies on site, our direct line and stationed liaison officers in Riyadh and Dubai coordinate directly with Kenyan embassy labor attaches to resolve disputes immediately.`,
    author: 'Grace Achieng Omondi',
    authorRole: 'Legal Counsel & Labor Standards Lead',
    date: 'August 08, 2026',
    readTime: '6 min read',
    category: 'Worker Rights & Law',
    tags: ['KAPEA', 'Worker Rights', 'UAE Labor Law', 'Saudi Labor Law'],
    featuredImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'post-03',
    slug: 'top-in-demand-jobs-gulf-for-kenyans',
    title: 'Top In-Demand Career Opportunities in the Gulf for 2026/2027',
    excerpt: 'From NEOM infrastructure in Saudi Arabia to Dubai tourism and Doha healthcare, explore which skills command the highest tax-free salaries.',
    content: `The Gulf region is experiencing monumental economic expansion with major projects like NEOM, Red Sea Global, Dubai Urban Plan 2040, and Qatar Vision 2030. Kenyan workers are recognized across the region for their fluency in English, strong work ethic, and quick trainability.

### 1. Hospitality & Food Service
Waitstaff, baristas, executive chefs, and front-office supervisors in Dubai and Bahrain earn attractive basic salaries plus substantial cash tips and service charges.

### 2. Certified Electricians, Plumbers & Welders
With thousands of commercial towers under construction, NITA-certified Kenyan artisans are commanding SAR 3,800 to 5,500 monthly with free food, housing, and overtime.

### 3. Healthcare Professionals
Registered nurses, lab technicians, and care specialists in Doha and Abu Dhabi enjoy some of the highest overseas remittances, often saving over KES 200,000 net each month.

### 4. Aviation & Mall Security
Reputable security firms in Abu Dhabi and Dubai offer career progression, SIRA certification, and high bonuses for disciplined Kenyan officers.`,
    author: 'Abbas Funguti',
    authorRole: 'CEO & Founder, Golden Hands Empowerment',
    date: 'August 02, 2026',
    readTime: '4 min read',
    category: 'Career Growth',
    tags: ['Gulf Jobs', 'High Salary', 'NEOM', 'Hospitality', 'Healthcare'],
    featuredImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'Candidates & Process',
    question: 'How do I apply for overseas jobs with Golden Hands Empowerment Ltd?',
    answer: 'You can apply directly online through this website by clicking "Apply Now" on any active job opening or clicking "Join Talent Pool". Alternatively, visit our main offices at Maendeleo House, 8th Floor, Nairobi, with your original Passport, National ID, Academic/Vocational Certificates, and Certificate of Good Conduct.'
  },
  {
    id: 'faq-02',
    category: 'Fees & Transparency',
    question: 'Are there any hidden deductions or illegal broker charges?',
    answer: 'Absolutely none. Golden Hands Empowerment Ltd operates under a strict Zero Exploitation policy. We are fully licensed and registered by the Kenya Association of Private Employment Agencies (KAPEA) and the National Employment Authority (NEA) under the Ministry of Labour for 20+ years. All visa and flight ticket costs for eligible categories are covered directly by the Gulf employer. Only statutory candidate-borne costs (such as GAMCA medical exam and Good Conduct processing) are clearly documented beforehand.'
  },
  {
    id: 'faq-03',
    category: 'Visa & Medical',
    question: 'What is the GAMCA / Wafid medical test and how much does it cost?',
    answer: 'The GAMCA (now Wafid) medical test is a mandatory health screening required by GCC embassies (Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, Oman). The standard clinic fee is set by the GCC medical board (approx. KES 12,000 payable directly to the accredited clinic in Nairobi). Golden Hands assists candidates with official online appointment slips and orientation.'
  },
  {
    id: 'faq-04',
    category: 'Gulf Living & Rights',
    question: 'Who provides my accommodation, food, and medical insurance abroad?',
    answer: 'Under our bilateral contracts, all verified Gulf employers provide free furnished accommodation, round-trip air transportation, and comprehensive medical insurance throughout your 2-year renewable contract. Depending on the job category, meals are either provided free on site or compensated through food allowances.'
  },
  {
    id: 'faq-05',
    category: 'Candidates & Process',
    question: 'How long does the recruitment and deployment process take?',
    answer: 'On average, from initial interview shortlisting to visa issuance, embassy attestation, and flight departure, the process takes between 3 to 6 weeks depending on the destination country and position.'
  },
  {
    id: 'faq-06',
    category: 'Employers & Manpower',
    question: 'I am a Gulf company or HR director. How can I request Kenyan manpower?',
    answer: 'Gulf employers can click the "For Employers" button or contact our Managing Director Abbas Funguti at goldenhandsempowerment@gmail.com / WhatsApp +254 721 514 222. We provide comprehensive Manpower Sourcing, Trade Testing, Video Interviews, Medical Verification, and Rapid Deployment Services with full compliance.'
  },
  {
    id: 'faq-07',
    category: 'Gulf Living & Rights',
    question: 'What happens if I face an issue or dispute while working abroad?',
    answer: 'Golden Hands maintains active welfare coordinators in Nairobi and liaison staff stationed across Saudi Arabia and UAE. You have a 24/7 dedicated WhatsApp hotline (+254 700 394 595 / +254 721 514 222) and direct registration with the Kenyan Embassy in Riyadh, Abu Dhabi, Doha, and Kuwait City to guarantee your safety and immediate support.'
  }
];

export const COMPANY_METRICS = {
  yearsInOperation: '20+',
  workersDeployed: '18,500+',
  partnerCompanies: '450+',
  safetyComplianceRate: '99.8%',
  countriesServed: '6 Gulf Nations',
  activeJobOpenings: '250+'
};

export const CONTACT_INFO = {
  companyName: 'Golden Hands Empowerment Ltd',
  tagline: 'Honest & Reliable Recruitment Agency',
  slogan: 'Creating Opportunities, Empowering Lives',
  licensing: 'Licensed by Ministry of Labour (NEA) & 20-Year Active KAPEA Member',
  locations: [
    {
      title: 'Headquarters & Recruitment Center',
      address: 'View Park Towers, 26th Floor, Utalii Lane / Uhuru Highway, Nairobi CBD, Kenya',
      box: 'P.O. Box 48678 – 00100 / P.O. Box 10235 – 00400, Nairobi, Kenya'
    }
  ],
  phones: [
    { label: 'Director / CEO (Abbas Funguti)', number: '+254 721 514 222', raw: '254721514222' },
    { label: 'Admin / Secretary (Wangui Njoki)', number: '+254 700 394 595', raw: '254700394595' },
    { label: 'Customer Helpline & Inquiries', number: '+254 712 345 678', raw: '254712345678' },
    { label: 'Overseas Welfare & Compliance', number: '+254 717 186 382', raw: '254717186382' }
  ],
  emails: [
    'goldenhandsempowerment@gmail.com',
    'mathaozand007@gmail.com',
    'Mathaozand@yahoo.com',
    'info@goldenhands.org'
  ],
  website: 'www.goldenhands.org',
  whatsappDirect: 'https://wa.me/254721514222?text=Hello%20Golden%20Hands%20Empowerment%2C%20I%20am%20inquiring%20about%20overseas%20job%20vacancies%20in%20the%20Gulf.'
};

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'GH-APP-8921',
    jobId: 'job-ksa-02',
    jobTitle: 'Certified Electrician & MEP Technician',
    jobCountry: 'Saudi Arabia',
    fullName: 'Dennis Kiprotich Cheruiyot',
    nationalId: '34891024',
    phone: '+254 728 901 234',
    whatsapp: '+254 728 901 234',
    email: 'dennis.cheruiyot@gmail.com',
    dateOfBirth: '1996-05-14',
    gender: 'Male',
    county: 'Nakuru County',
    passportStatus: 'Valid Passport (Ready)',
    passportNumber: 'AK1092834',
    experienceYears: '3 Years',
    currentOccupation: 'Site Electrician at Rift Valley Electricals',
    educationLevel: 'NITA Grade II Wireman Certificate',
    medicalFitnessConfirmed: true,
    readyToTravelIn30Days: true,
    status: 'Visa Processing',
    appliedAt: '2026-08-11'
  },
  {
    id: 'GH-APP-8922',
    jobId: 'job-uae-01',
    jobTitle: 'Hospitality & Executive Banquet Server',
    jobCountry: 'United Arab Emirates',
    fullName: 'Mercy Nyambura Mwangi',
    nationalId: '36712093',
    phone: '+254 711 456 789',
    whatsapp: '+254 711 456 789',
    email: 'mercy.mwangi.kenya@gmail.com',
    dateOfBirth: '1998-11-20',
    gender: 'Female',
    county: 'Kiambu County',
    passportStatus: 'Valid Passport (Ready)',
    passportNumber: 'AK2837194',
    experienceYears: '2 Years',
    currentOccupation: 'Banquet Waitress at Safari Park Hotel Nairobi',
    educationLevel: 'Diploma in Food & Beverage Service (Utalii College)',
    medicalFitnessConfirmed: true,
    readyToTravelIn30Days: true,
    status: 'Interview Shortlist',
    appliedAt: '2026-08-12'
  },
  {
    id: 'GH-APP-8923',
    jobId: 'job-qtr-03',
    jobTitle: 'Registered Staff Nurse (ICU & ER)',
    jobCountry: 'Qatar',
    fullName: 'Brenda Akinyi Ochieng',
    nationalId: '31289471',
    phone: '+254 720 334 556',
    whatsapp: '+254 720 334 556',
    email: 'brenda.akinyi.rn@gmail.com',
    dateOfBirth: '1993-02-18',
    gender: 'Female',
    county: 'Kisumu County',
    passportStatus: 'Valid Passport (Ready)',
    passportNumber: 'AK0918237',
    experienceYears: '4 Years',
    currentOccupation: 'Staff Nurse at Aga Khan University Hospital',
    educationLevel: 'Bachelor of Science in Nursing (BSN) + NCK Registered',
    medicalFitnessConfirmed: true,
    readyToTravelIn30Days: true,
    status: 'Approved & Deployed',
    appliedAt: '2026-08-05'
  }
];

export const INITIAL_EMPLOYER_INQUIRIES: EmployerInquiry[] = [
  {
    id: 'EMP-9021',
    companyName: 'Alysr Alalme Contracting & Manpower Group',
    contactPerson: 'Eng. Khalid Al-Mutairi',
    designation: 'Vice President of Human Capital',
    country: 'Saudi Arabia',
    city: 'Riyadh (KAFD Commercial Towers)',
    email: 'khalid.mutairi@alysr-group.sa',
    phone: '+966 54 892 1092',
    sector: 'Construction & Engineering',
    workersNeeded: 65,
    targetDeploymentMonth: 'Within 30 Days (Urgent)',
    rolesDescription: 'Seeking 35 Certified Welders (6G), 20 Structural Steel Riggers, and 10 Heavy Equipment Mechanics for ongoing metro and commercial hub expansion.',
    createdAt: '2026-08-12'
  },
  {
    id: 'EMP-9022',
    companyName: 'Gulf Royal Hospitality & Catering Group',
    contactPerson: 'Pierre Delacroix',
    designation: 'Regional Operations Director',
    country: 'United Arab Emirates',
    city: 'Dubai (Palm Jumeirah Resort)',
    email: 'p.delacroix@gulfroyalhospitality.ae',
    phone: '+971 50 781 4421',
    sector: 'Hospitality & Catering',
    workersNeeded: 40,
    targetDeploymentMonth: 'Within 45 Days',
    rolesDescription: 'Seeking 25 English-speaking Banquet Servers, 10 Baristas, and 5 Commis Chefs with clean background and hospitality grooming.',
    createdAt: '2026-08-13'
  }
];

export const INITIAL_TALENT_POOL: TalentPoolSubmission[] = [
  {
    id: 'TP-101',
    fullName: 'Kelvin Kiprop Sang',
    phone: '+254 722 890 123',
    email: 'kelvin.sang@gmail.com',
    preferredCountry: 'Saudi Arabia',
    preferredCategory: 'Skilled Trades',
    passportReady: true,
    experienceYears: '3 Years',
    submittedAt: '2026-08-13'
  },
  {
    id: 'TP-102',
    fullName: 'Faith Wanjiku Kariuki',
    phone: '+254 701 556 778',
    email: 'faith.wanjiku@gmail.com',
    preferredCountry: 'United Arab Emirates',
    preferredCategory: 'Hospitality',
    passportReady: true,
    experienceYears: '2 Years',
    submittedAt: '2026-08-14'
  }
];

export const TESTIMONIALS_DATA = TESTIMONIALS;
export const FAQ_DATA = FAQS;

export const ETHICAL_PILLARS = [
  {
    id: '01',
    title: 'Employer-Funded Deployment Costs',
    description: 'We enforce the Employer Pays Principle. Gulf employers cover standard work visas, airfare, and deployment logistics. We forbid unauthorized processing markups.',
    benefit: 'Zero Debt Bondage'
  },
  {
    id: '02',
    title: 'WPS Electronic Wage Protection',
    description: 'All contracts mandate automated direct deposit to the candidate’s bank account or payroll card under Saudi Musaned/Qiwa and UAE MOHRE WPS systems.',
    benefit: 'Guaranteed On-Time Pay'
  },
  {
    id: '03',
    title: '24/7 Diplomatic & Welfare Support',
    description: 'Direct liaison with the Kenyan Embassy in Riyadh, Abu Dhabi, Doha, and Kuwait, plus emergency WhatsApp hotline monitored 24 hours daily.',
    benefit: 'Constant Candidate Safety'
  },
  {
    id: '04',
    title: 'Verified Living & Housing Standards',
    description: 'Every employer accommodation undergoes pre-deployment inspection to ensure furnished rooms, air conditioning, clean utilities, and medical insurance.',
    benefit: 'Dignified Living Quarters'
  },
  {
    id: '05',
    title: 'Rigorous Legal Contract Review',
    description: 'Candidates receive their official bilingual contract in Kenya before travel, with transparent explanation of duties, hours, overtime rates, and rest days.',
    benefit: 'Full Contractual Clarity'
  },
  {
    id: '06',
    title: '20-Year KAPEA Licensing & NEA Vetting',
    description: 'Active compliance under the Ministry of Labour and Kenya Association of Private Employment Agencies (KAPEA) with zero tolerance for illegal brokers.',
    benefit: 'Licensed & Audited Operations'
  }
];

export const AGENCY_SERVICES = [
  {
    id: 'srv-1',
    title: 'Global Talent Sourcing & Screening',
    description: 'Rigorous national recruitment across all 47 Kenyan counties with document verification, DCI background checks, and trade validation.',
    icon: 'Users',
    keyDeliverables: ['County-wide reach', 'DCI background checks', 'Trade verification'],
    forWho: 'Skilled Professionals'
  },
  {
    id: 'srv-2',
    title: 'NITA Certified Trade Testing',
    description: 'Practical technical evaluations at recognized Kenyan vocational testing centers for electricians, welders, plumbers, and mechanics.',
    icon: 'Wrench',
    keyDeliverables: ['Technical assessments', 'NITA certification', 'Skills validation'],
    forWho: 'Technicians & Artisans'
  },
  {
    id: 'srv-3',
    title: 'GAMCA / Wafid Medical Coordination',
    description: 'Official online booking, guidance, and accompaniment to accredited GCC medical centers in Nairobi for rapid health clearance.',
    icon: 'ShieldCheck',
    keyDeliverables: ['Online booking', 'Clinic accompaniment', 'Medical guidance'],
    forWho: 'All GCC Candidates'
  },
  {
    id: 'srv-4',
    title: 'Embassy Attestation & Visa Processing',
    description: 'Direct handling of Ministry of Foreign Affairs attestation, Saudi/UAE/Qatar embassy visa endorsement, and NEA clearance.',
    icon: 'FileCheck',
    keyDeliverables: ['Ministry attestation', 'Visa endorsement', 'NEA clearance'],
    forWho: 'Selected Candidates'
  },
  {
    id: 'srv-5',
    title: 'Pre-Departure Culture & Language Training',
    description: '3-day intensive orientation covering Gulf workplace etiquette, basic Arabic greetings, labor laws, and financial literacy.',
    icon: 'GraduationCap',
    keyDeliverables: ['Cultural orientation', 'Basic Arabic', 'Labour law briefing'],
    forWho: 'Ready-to-Deploy Workers'
  },
  {
    id: 'srv-6',
    title: 'Stationed Welfare & Repatriation Desk',
    description: 'On-the-ground support coordinators in Riyadh and Dubai working closely with Kenyan diplomatic missions for worker welfare.',
    icon: 'HeartHandshake',
    keyDeliverables: ['24/7 Welfare support', 'Embassy registration', 'Dispute resolution'],
    forWho: 'Workers in Gulf'
  }
];

export const PARTNERS = GULF_PARTNERS;


