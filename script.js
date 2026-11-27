/**
 * DakshCyberCafe - Modern Interactive Core
 * Vanilla JavaScript (No Frameworks, No Backend Required)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all interactive modules
  initServicesData();
  initSearchAndFilters();
  initCostEstimator();
  initShopStatusBadge();
  initMobileNavigation();
  initNavbarScrollState();
});

/* ==========================================================================
   1. Comprehensive Services Data Store
   ========================================================================== */
const SERVICES_DATA = [
  // ---------------- Passport Services ----------------
  {
    id: 'passport-fresh',
    category: 'passport',
    categoryName: 'Passport Services',
    title: 'Fresh / New Passport',
    description: 'Complete new passport registration, document verification, appointment booking & online fee payment.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path><circle cx="12" cy="8" r="2"></circle><line x1="9" y1="13" x2="15" y2="13"></line></svg>`,
    documents: [
      'Aadhaar Card (Linked with active mobile)',
      'Proof of Date of Birth (Birth Certificate or 10th Marksheet/Leaving Certificate)',
      'Address Proof (Electricity Bill, Bank Passbook, or Rent Agreement)',
      '2 Passport size photographs with white background'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to apply for a Fresh / New Passport. Please guide me.'
  },
  {
    id: 'passport-reissue',
    category: 'passport',
    categoryName: 'Passport Services',
    title: 'Passport Reissue / Renewal',
    description: 'Hassle-free passport renewal before/after expiry, page exhaustion, or validity extension.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>`,
    documents: [
      'Original Old Passport (First and last 2 pages copy)',
      'Self-attested copy of validity/ECR/Non-ECR page',
      'Address Proof (If current address has changed)',
      'Aadhaar Card & 2 Passport Photos'
    ],
    waMessage: 'Hello DakshCyberCafe, I need to get my Passport Reissued/Renewed. Please share details.'
  },
  {
    id: 'passport-lost-damaged',
    category: 'passport',
    categoryName: 'Passport Services',
    title: 'Lost / Damaged Passport',
    description: 'Assistance with police FIR documentation, annexures, and urgent replacement passport application.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
    documents: [
      'Police Loss Report / FIR Copy',
      'Affidavit / Annexure F stating loss or damage condition',
      'Photocopy of previous passport (if available)',
      'Aadhaar Card, Birth Proof & 2 Photos'
    ],
    waMessage: 'Hello DakshCyberCafe, my passport is Lost/Damaged and I need help applying for a duplicate.'
  },
  {
    id: 'passport-correction',
    category: 'passport',
    categoryName: 'Passport Services',
    title: 'Passport Correction & Changes',
    description: 'Name change after marriage, spelling rectification, date of birth correction or address modification.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>`,
    documents: [
      'Original Existing Passport',
      'Gazette Notification / Marriage Certificate / Deed Poll (for name change)',
      'Supporting Govt ID reflecting updated correct details',
      'Aadhaar Card'
    ],
    waMessage: 'Hello DakshCyberCafe, I need help with Passport Correction and updating my details.'
  },

  // ---------------- Printing & Scanning ----------------
  {
    id: 'print-color',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'Color Copy & High-Res Printing',
    description: 'Vibrant, high-dpi color laser printing for projects, presentations, photos, and certificates.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24M14.83 9.17l4.24-4.24M14.83 14.83l4.24 4.24M9.17 14.83l-4.24 4.24"></path></svg>`,
    documents: [
      'Soft copy file via WhatsApp (+91 9737839262) or Email',
      'Pen Drive / Flash Drive / Google Drive link',
      'Or original physical document for color photocopy'
    ],
    waMessage: 'Hello DakshCyberCafe, I need color printing/photocopy. Sending you the file.'
  },
  {
    id: 'print-bw',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'B&W Laser Printing (₹5/Page)',
    description: 'Lightning-fast laserjet printing on crisp 75 GSM paper with single and double-sided options.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>`,
    documents: [
      'Soft copy PDF, Word Document, or Image via WhatsApp',
      'Original paper documents for instant xerox copies'
    ],
    waMessage: 'Hello DakshCyberCafe, I need B&W printing for my documents. Sending file now.'
  },
  {
    id: 'print-pvc',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'PVC Smart Card Printing',
    description: 'Waterproof, durable, wallet-ready plastic PVC cards for Aadhaar, PAN, Voter ID, Driving Licence, & Ayushman.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>`,
    documents: [
      'Official e-Aadhaar PDF / Voter Card / PAN card e-copy',
      'Registered mobile number for OTP verification (if downloading fresh card)'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to print a PVC Smart Card (Aadhaar/PAN/Ayushman).'
  },
  {
    id: 'lamination',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'Document Lamination',
    description: 'Heavy-duty thermal lamination for certificates, marksheets, ID cards, and legal documents.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="3" x2="9" y2="21"></line></svg>`,
    documents: [
      'Original marksheets, degree certificates, land records, or ID cards to be preserved'
    ],
    waMessage: 'Hello DakshCyberCafe, I need document lamination services.'
  },
  {
    id: 'scan-doc',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'Document Scanning (A4 / Legal)',
    description: 'High-resolution 300+ DPI color scanning converted to single or merged multi-page compressed PDFs.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
    documents: [
      'Original physical paper sheets / documents to be scanned',
      'WhatsApp number or email address for digital delivery'
    ],
    waMessage: 'Hello DakshCyberCafe, I need document scanning into PDF/JPG.'
  },
  {
    id: 'photo-passport',
    category: 'printing',
    categoryName: 'Printing & Scanning',
    title: 'Instant Passport Size Photos',
    description: 'Professional studio lighting photo shoot with instant 8, 16, or 32 print sets (white/blue background).',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>`,
    documents: [
      'Walk-in photo capture at shop (formal dress recommended)',
      'Or send an existing clear digital portrait for background cleanup and sizing'
    ],
    waMessage: 'Hello DakshCyberCafe, I need instant passport size photos printed.'
  },

  // ---------------- Online Form Filling ----------------
  {
    id: 'form-exam',
    category: 'form-filling',
    categoryName: 'Online Form Filling',
    title: 'Government Exam & Recruitment Forms',
    description: 'Accurate form submission for GPSC, UPSC, SSC, Banking, Talati, Police Bharti, Railway, and State exams.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>`,
    documents: [
      'Passport size photograph & Signature scan',
      'Aadhaar Card & active mobile number',
      '10th, 12th & Graduation/Degree Marksheets',
      'Caste Certificate / Non-Creamy Layer (if applicable)'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to fill a Govt Exam form. Please let me know the process.'
  },
  {
    id: 'form-college',
    category: 'form-filling',
    categoryName: 'Online Form Filling',
    title: 'College & University Admission Forms',
    description: 'End-to-end guidance for Gujarat University, GTU, ACPC engineering/pharmacy, and medical counseling portals.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>`,
    documents: [
      '10th & 12th Standard Marksheets & School Leaving Certificate (LC)',
      'Entrance Exam Scorecard (GUJCET / JEE / NEET if applicable)',
      'Income Certificate & Caste Certificate',
      'Aadhaar Card & Bank Account Passbook'
    ],
    waMessage: 'Hello DakshCyberCafe, I need assistance with College Admission form filling.'
  },
  {
    id: 'form-scholarship',
    category: 'form-filling',
    categoryName: 'Online Form Filling',
    title: 'Govt & State Scholarship Forms',
    description: 'Digital Gujarat Scholarship, National Scholarship Portal (NSP), MYSY (Mukhyamantri Yuva Swavalamban Yojana).',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`,
    documents: [
      'College Bonafide Certificate & Current Year Fee Receipt',
      'Previous year passed Marksheets',
      'Income Certificate (Mamlatdar certified)',
      'Student Bank Passbook & Aadhaar linked with NPCI'
    ],
    waMessage: 'Hello DakshCyberCafe, I need help applying for Digital Gujarat / MYSY Scholarship.'
  },
  {
    id: 'form-foreign-loan',
    category: 'form-filling',
    categoryName: 'Online Form Filling',
    title: 'Foreign Study Loan & Visa Paperwork',
    description: 'Documentation compilation, affidavit preparation, bank loan forms, and student visa file preparation.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="12" y1="11" x2="12" y2="17"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg>`,
    documents: [
      'University Offer Letter / I-20 Form',
      'Academic Marksheets & Degree Certificates',
      'Sponsor KYC, ITR (Income Tax Returns) & Bank Statements',
      'Valid Passport'
    ],
    waMessage: 'Hello DakshCyberCafe, I need assistance with Foreign Study Loan / Visa documentation.'
  },
  {
    id: 'form-navodaya',
    category: 'form-filling',
    categoryName: 'Online Form Filling',
    title: 'Jawahar Navodaya & School Entrance',
    description: 'Error-free registration for JNVST 6th & 9th class admissions, Sainik School, and RTE Gujarat admissions.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
    documents: [
      'Student Birth Certificate & Aadhaar Card',
      'School Headmaster Verified Study Certificate',
      'Passport size photo & Parent Signature'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to apply for Jawahar Navodaya / School entrance admission.'
  },

  // ---------------- Online Ticket Booking ----------------
  {
    id: 'ticket-flight',
    category: 'ticket-booking',
    categoryName: 'Online Ticket Booking',
    title: 'Flight Ticket Booking (Domestic & Intl)',
    description: 'Compare lowest airfares across IndiGo, Air India, SpiceJet & international airlines with seat selection.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.3c.4-.2.6-.6.5-1.1z"></path></svg>`,
    documents: [
      'Passenger Full Name as per Govt ID / Passport',
      'Travel dates & preferred departure times',
      'Passport copy (for international travel)'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to book Flight Tickets. Please quote fares.'
  },
  {
    id: 'ticket-train',
    category: 'ticket-booking',
    categoryName: 'Online Ticket Booking',
    title: 'Train Ticket Booking (IRCTC Authorized)',
    description: 'Instant Sleeper, 3AC, 2AC, Executive Class, and Tatkal quota train reservations with live PNR tracking.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="16" rx="2"></rect><path d="M4 11h16"></path><path d="M12 3v8"></path><path d="m8 19-2 3"></path><path d="m16 19 2 3"></path><circle cx="8" cy="15" r="1"></circle><circle cx="16" cy="15" r="1"></circle></svg>`,
    documents: [
      'Passenger Names, Age, and Berth Preferences (Lower/Middle/Upper)',
      'Boarding & Destination Stations',
      'Travel date & Aadhaar/Govt ID details'
    ],
    waMessage: 'Hello DakshCyberCafe, I need to book a Train Ticket on IRCTC.'
  },
  {
    id: 'ticket-bus',
    category: 'ticket-booking',
    categoryName: 'Online Ticket Booking',
    title: 'Bus Ticket (GSRTC & Private Travels)',
    description: 'Express, Gurjarnagari, Sleeper, Volvo AC coach reservations for GSRTC and private travels across India.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="15" rx="2"></rect><path d="M3 9h18"></path><circle cx="7" cy="18" r="2"></circle><circle cx="17" cy="18" r="2"></circle></svg>`,
    documents: [
      'Source, Destination & Date of travel',
      'Passenger Name, Age, and Mobile number'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to book a GSRTC / Private Bus ticket.'
  },

  // ---------------- Govt & Digital Services ----------------
  {
    id: 'govt-pan',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'PAN Card Services (New / Correction)',
    description: 'Instant NSDL/UTI PAN card registration, minor to major conversion, reprint, and Aadhaar linking.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="3"></rect><circle cx="9" cy="10" r="2"></circle><line x1="15" y1="8" x2="17" y2="8"></line><line x1="15" y1="12" x2="17" y2="12"></line><line x1="7" y1="16" x2="17" y2="16"></line></svg>`,
    documents: [
      'Aadhaar Card (With mobile number linked for OTP)',
      '2 Passport size photographs',
      'Previous PAN card copy (if applying for correction/reprint)'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to apply for a new PAN Card or make corrections.'
  },
  {
    id: 'govt-eshram',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'E-Shram Card Registration',
    description: 'National unorganized workers portal registration with official UAN number & instant laminated card.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>`,
    documents: [
      'Aadhaar Card linked with active mobile number',
      'Bank Account Passbook (IFSC code & account number)',
      'Nominee details (Aadhaar & birth date)'
    ],
    waMessage: 'Hello DakshCyberCafe, I need to generate an E-Shram Card.'
  },
  {
    id: 'govt-bills',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'Utility Bill Payments & Recharges',
    description: 'Instant BBPS payments for UGVCL electricity, PNG cooking gas, water tax, FASTag recharge, and mobile bills.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`,
    documents: [
      'Consumer / Connection Number from previous bill copy',
      'Cash or UPI payment'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to pay my Electricity/Gas/Utility bill.'
  },
  {
    id: 'govt-geb-namechange',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'G.E.B. / UGVCL Meter Name Change',
    description: 'Legal application & file submission for electric meter ownership transfer to buyer or legal heir.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>`,
    documents: [
      'Index-2 / Registered Sale Deed / Dastavej copy',
      'Latest paid UGVCL Electricity Bill receipt',
      'New Applicant Aadhaar Card & PAN Card',
      'NOC / Consent from previous owner (or Death Certificate if inherited)'
    ],
    waMessage: 'Hello DakshCyberCafe, I need help with G.E.B. / UGVCL electricity meter name change.'
  },
  {
    id: 'govt-jeevan-praman',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'Jeevan Praman (Digital Life Certificate)',
    description: 'Biometric fingerprint verified Digital Life Certificate submission for Central, State & Defence pensioners.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 0 0-7.07 17.07A10 10 0 0 0 12 22a10 10 0 0 0 7.07-2.93A10 10 0 0 0 12 2z"></path><path d="M12 6v6l4 2"></path></svg>`,
    documents: [
      'Pension Payment Order (PPO) Number',
      'Pension Bank Account Passbook',
      'Aadhaar Card',
      'Physical presence of pensioner for biometric thumb scan'
    ],
    waMessage: 'Hello DakshCyberCafe, I need to submit Jeevan Praman (Digital Life Certificate).'
  },
  {
    id: 'govt-pm-kisan',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'PM-Kisan Registration & Biometric eKYC',
    description: 'Pradhan Mantri Kisan Samman Nidhi registration, land record updation, and thumb biometric e-KYC.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    documents: [
      '7/12 & 8-A Land Record (Jamin Na Dastavej)',
      'Farmer Aadhaar Card & linked mobile number',
      'Bank Account Passbook with NPCI linking'
    ],
    waMessage: 'Hello DakshCyberCafe, I need to do PM-Kisan eKYC / New Registration.'
  },
  {
    id: 'govt-pm-ujjwala',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'PM Ujjwala Yojana Gas Connection',
    description: 'Subsidized LPG gas connection registration for eligible women heads of BPL/SECC households.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path></svg>`,
    documents: [
      'Ration Card (NFSA / BPL category)',
      'Aadhaar card of adult family members listed in ration card',
      'Bank Account Passbook of female applicant'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to inquire about PM Ujjwala Yojana gas application.'
  },
  {
    id: 'govt-msme-udyam',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'MSME (Udyam) Business Registration',
    description: 'Government registered business certificate for shops, small traders, micro enterprises, and startup loans.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
    documents: [
      'Proprietor Aadhaar Card & PAN Card',
      'Shop / Business Name & Physical Address',
      'Business Bank Account IFSC & Account Number',
      'Number of employees & turnover details'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to register for an MSME Udyam Certificate.'
  },
  {
    id: 'govt-fssai',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'Food License (FSSAI Registration)',
    description: 'New registration & renewal for food stalls, tea centers, restaurants, caterers, and grocery stores.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>`,
    documents: [
      'Applicant Passport Photo & Govt Photo ID (Aadhaar/PAN)',
      'Shop Address Proof (Rent agreement / Electricity bill)',
      'List of food categories prepared or sold'
    ],
    waMessage: 'Hello DakshCyberCafe, I need help obtaining a Food License (FSSAI).'
  },
  {
    id: 'govt-aeps',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'AEPS Cash Withdrawal & Money Transfer',
    description: 'Instant Aadhaar-linked biometric cash withdrawal (mini-ATM), balance inquiry, and urgent IMPS money transfer.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    documents: [
      'Bank Account holder with Aadhaar linked to their bank account',
      'Physical presence for biometric thumb verification'
    ],
    waMessage: 'Hello DakshCyberCafe, I want to inquire about AEPS cash withdrawal / money transfer.'
  },
  {
    id: 'govt-biodata',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'Professional Bio-data & Job Resume',
    description: 'Elegant Gujarati & English Marriage Bio-data designs, and professional ATS-friendly corporate resumes.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>`,
    documents: [
      'Personal, Educational & Family Information',
      'Clear passport size photo for profile embedding'
    ],
    waMessage: 'Hello DakshCyberCafe, I need a Marriage Bio-data / Job Resume created.'
  },
  {
    id: 'govt-kunwarbai',
    category: 'govt-digital',
    categoryName: 'Govt & Digital Services',
    title: 'Kunwarbai Nu Mameru Scheme',
    description: 'Gujarat Govt financial assistance scheme for marriage of eligible girl child from SEBC/SC/ST families.',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`,
    documents: [
      'Bride & Groom Aadhaar Card & Wedding Card (Kankotri)',
      'Marriage Registration Certificate (Lagna Nondhani Dakhlo)',
      'Father/Mother Caste Certificate & Income Certificate',
      'Bride Bank Passbook copy'
    ],
    waMessage: 'Hello DakshCyberCafe, I need help applying for Kunwarbai Nu Mameru scheme.'
  }
];

/* ==========================================================================
   2. Services Section: Search, Filter Tabs & Accordion
   ========================================================================== */
function initServicesData() {
  updateCategoryCounts();
  renderServices(SERVICES_DATA);
}

function updateCategoryCounts() {
  const counts = {
    all: SERVICES_DATA.length,
    passport: 0,
    printing: 0,
    'form-filling': 0,
    'ticket-booking': 0,
    'govt-digital': 0
  };

  SERVICES_DATA.forEach(item => {
    if (counts[item.category] !== undefined) {
      counts[item.category]++;
    }
  });

  for (const [key, count] of Object.entries(counts)) {
    const el = document.getElementById(`count-${key}`);
    if (el) el.textContent = count;
  }
}

function renderServices(servicesToRender) {
  const grid = document.getElementById('servicesGrid');
  const noResults = document.getElementById('noResultsState');

  if (!grid) return;

  if (servicesToRender.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = servicesToRender.map(service => {
    const docItemsHtml = service.documents.map(doc => `
      <li class="doc-checklist-item">
        <svg class="doc-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${doc}</span>
      </li>
    `).join('');

    const waHref = `https://wa.me/919737839262?text=${encodeURIComponent(service.waMessage)}`;

    return `
      <article class="service-item-card" data-category="${service.category}">
        <div class="service-card-top">
          <span class="service-category-badge cat-${service.category}">${service.categoryName}</span>
          <div class="service-icon-box" aria-hidden="true">
            ${service.icon}
          </div>
        </div>

        <h3 class="service-card-title">${service.title}</h3>
        <p class="service-card-desc">${service.description}</p>

        <!-- Collapsible Document Checklist -->
        <button 
          type="button" 
          class="doc-accordion-toggle" 
          onclick="toggleDocumentAccordion(this, '${service.id}')"
          aria-expanded="false"
        >
          <span>📄 View Required Documents</span>
          <svg class="toggle-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        <div id="docs-${service.id}" class="doc-checklist-box">
          <div class="doc-checklist-heading">Checklist to bring or share:</div>
          <ul class="doc-checklist-items">
            ${docItemsHtml}
          </ul>
        </div>

        <!-- WhatsApp Enquire CTA -->
        <div class="service-card-action">
          <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-card-whatsapp">
            <svg viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.885-9.885 9.885m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.712 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>Book / Enquire on WhatsApp</span>
          </a>
        </div>
      </article>
    `;
  }).join('');
}

// Global accordion toggler accessible from inline event handler
window.toggleDocumentAccordion = function(buttonEl, serviceId) {
  const panel = document.getElementById(`docs-${serviceId}`);
  if (!panel) return;

  const isExpanded = panel.classList.contains('show');
  if (isExpanded) {
    panel.classList.remove('show');
    buttonEl.classList.remove('expanded');
    buttonEl.setAttribute('aria-expanded', 'false');
  } else {
    panel.classList.add('show');
    buttonEl.classList.add('expanded');
    buttonEl.setAttribute('aria-expanded', 'true');
  }
};

function initSearchAndFilters() {
  const searchInput = document.getElementById('serviceSearchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const resetBtn = document.getElementById('resetSearchBtn');

  let currentCategory = 'all';
  let searchQuery = '';

  function applyFilterAndSearch() {
    const q = searchQuery.toLowerCase().trim();

    const filtered = SERVICES_DATA.filter(item => {
      // Category match
      const categoryMatch = currentCategory === 'all' || item.category === currentCategory;
      if (!categoryMatch) return false;

      // Text query match
      if (!q) return true;

      const titleMatch = item.title.toLowerCase().includes(q);
      const descMatch = item.description.toLowerCase().includes(q);
      const docsMatch = item.documents.some(doc => doc.toLowerCase().includes(q));
      const catMatch = item.categoryName.toLowerCase().includes(q);

      return titleMatch || descMatch || docsMatch || catMatch;
    });

    renderServices(filtered);

    // Toggle clear button visibility
    if (searchClearBtn) {
      searchClearBtn.style.display = q.length > 0 ? 'block' : 'none';
    }
  }

  // Search input typing
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilterAndSearch();
    });
  }

  // Clear button click
  if (searchClearBtn) {
    searchClearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      applyFilterAndSearch();
      if (searchInput) searchInput.focus();
    });
  }

  // Filter tabs click
  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      currentCategory = tab.getAttribute('data-filter') || 'all';
      applyFilterAndSearch();
    });
  });

  // Reset button in empty state
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      searchQuery = '';
      currentCategory = 'all';

      filterTabs.forEach(t => {
        if (t.getAttribute('data-filter') === 'all') {
          t.classList.add('active');
          t.setAttribute('aria-selected', 'true');
        } else {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        }
      });

      applyFilterAndSearch();
    });
  }
}

/* ==========================================================================
   3. Quick Estimate Cost Calculator
   ========================================================================== */
function initCostEstimator() {
  const serviceSelect = document.getElementById('calcServiceSelect');
  const qtyInput = document.getElementById('calcQtyInput');
  const minusBtn = document.getElementById('calcMinusBtn');
  const plusBtn = document.getElementById('calcPlusBtn');
  const unitLabel = document.getElementById('calcUnitLabel');
  const formulaLabel = document.getElementById('calcFormula');
  const totalDisplay = document.getElementById('calcGrandTotal');
  const orderWhatsAppBtn = document.getElementById('calcOrderWhatsAppBtn');

  if (!serviceSelect || !qtyInput) return;

  function recalculate() {
    const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
    const rate = parseFloat(selectedOption.getAttribute('data-rate')) || 0;
    const unit = selectedOption.getAttribute('data-unit') || 'Units';
    let qty = parseInt(qtyInput.value, 10);

    if (isNaN(qty) || qty < 1) {
      qty = 1;
      qtyInput.value = 1;
    }

    if (unitLabel) unitLabel.textContent = unit;

    const total = qty * rate;

    if (formulaLabel) {
      formulaLabel.textContent = `${qty} ${unit} × ₹${rate} per ${unit.replace(/s$/i, '')}`;
    }

    if (totalDisplay) {
      totalDisplay.textContent = total.toLocaleString('en-IN');
    }
  }

  // Event Listeners
  serviceSelect.addEventListener('change', recalculate);
  qtyInput.addEventListener('input', recalculate);

  if (minusBtn) {
    minusBtn.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val > 1) {
        qtyInput.value = val - 1;
        recalculate();
      }
    });
  }

  if (plusBtn) {
    plusBtn.addEventListener('click', () => {
      let val = parseInt(qtyInput.value, 10) || 1;
      if (val < 999) {
        qtyInput.value = val + 1;
        recalculate();
      }
    });
  }

  // Pre-fill and open WhatsApp
  if (orderWhatsAppBtn) {
    orderWhatsAppBtn.addEventListener('click', () => {
      const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];
      const serviceName = selectedOption.text.split('(')[0].trim();
      const unit = selectedOption.getAttribute('data-unit') || 'Units';
      const qty = parseInt(qtyInput.value, 10) || 1;
      const rate = parseFloat(selectedOption.getAttribute('data-rate')) || 0;
      const total = qty * rate;

      const message = `Hello DakshCyberCafe, I would like to place an order based on your Price Calculator:\n\n• Service: ${serviceName}\n• Quantity: ${qty} ${unit}\n• Estimated Total: ₹${total}\n\nPlease confirm availability and details. Thank you!`;
      const url = `https://wa.me/919737839262?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // Initial calculation
  recalculate();
}

/* ==========================================================================
   4. Dynamic Shop Open/Closed Status (IST - UTC+5:30)
   ========================================================================== */
function initShopStatusBadge() {
  const badge = document.getElementById('shopStatusBadge');
  const textEl = document.getElementById('shopStatusText');

  if (!badge || !textEl) return;

  function updateStatus() {
    // Current UTC time converted to Indian Standard Time (UTC + 5.5 hours)
    const now = new Date();
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istTime = new Date(utcTime + (3600000 * 5.5));

    const day = istTime.getDay(); // 0 is Sunday, 1 is Monday, ..., 6 is Saturday
    const hours = istTime.getHours();
    const minutes = istTime.getMinutes();
    const currentMinutes = (hours * 60) + minutes;

    // Working Hours: Monday (1) to Saturday (6): 9:00 AM (540m) to 8:30 PM (1230m)
    const openTimeMinutes = 9 * 60; // 9:00 AM = 540 min
    const closeTimeMinutes = (20 * 60) + 30; // 8:30 PM = 1230 min

    const isSunday = (day === 0);
    const isWorkingDay = (day >= 1 && day <= 6);
    const isOpenNow = isWorkingDay && (currentMinutes >= openTimeMinutes && currentMinutes < closeTimeMinutes);

    badge.classList.remove('status-loading', 'status-open', 'status-closed');

    if (isOpenNow) {
      badge.classList.add('status-open');
      textEl.textContent = 'Open Now • Closes at 8:30 PM';
    } else {
      badge.classList.add('status-closed');
      if (isSunday) {
        textEl.textContent = 'Closed Now • Opens Monday at 9:00 AM';
      } else if (currentMinutes < openTimeMinutes) {
        textEl.textContent = 'Closed Now • Opens Today at 9:00 AM';
      } else {
        // Evening after 8:30 PM
        if (day === 6) {
          textEl.textContent = 'Closed Now • Opens Monday at 9:00 AM';
        } else {
          textEl.textContent = 'Closed Now • Opens Tomorrow at 9:00 AM';
        }
      }
    }
  }

  updateStatus();
  // Refresh every 60 seconds
  setInterval(updateStatus, 60000);
}

/* ==========================================================================
   5. Mobile Hamburger Navigation
   ========================================================================== */
function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  // Close menu when any nav link is tapped
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
    });
  });
}

/* ==========================================================================
   6. Sticky Navbar Scrolled State
   ========================================================================== */
function initNavbarScrollState() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}
