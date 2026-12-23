// DRIEMS University (SOET) — Guidance Desk Starter Data
// Edit counter locations, timings, and lastVerified dates here as your team confirms them.

const CATEGORIES = [
  { id: 'All', label: 'All Guides', icon: 'layers', desc: 'Browse all 20 SOET campus guides' },
  { id: 'Certificates', label: 'Certificates', icon: 'award', desc: 'Bonafide, TC, Migration, NOC, Transcripts' },
  { id: 'Exams', label: 'Exams', icon: 'clipboard-check', desc: 'Exam forms, backlogs, revaluation' },
  { id: 'Fees', label: 'Fees', icon: 'receipt', desc: 'Receipts, scholarships, fee clearance' },
  { id: 'Academics', label: 'Academics', icon: 'graduation-cap', desc: 'Leave, attendance, branch change' },
  { id: 'Hostel & Transport', label: 'Hostel & Transport', icon: 'bus', desc: 'Bus pass, hostel outpass, anti-ragging' },
  { id: 'Library & IT', label: 'Library & IT', icon: 'laptop', desc: 'ID card, no-dues, Wi-Fi & ERP portal' }
];

// Office hours are 24-hour IST format [openHour, openMin, closeHour, closeMin]
const FAQ_ENTRIES = [
  {
    id: 'bonafide',
    category: 'Certificates',
    title: 'How to get a Bonafide Certificate',
    summary: 'Required for scholarships, bank loans, bus/train concessions, and passports.',
    keywords: ['bonafide', 'certificate', 'scholarship', 'passport', 'bank loan', 'student proof', 'study certificate'],
    office: 'SOET Academic Cell / Student Section',
    location: 'Admin Block, Ground Floor (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-12-01',
    formName: 'Bonafide Certificate Request Form',
    steps: [
      'Collect or download the Bonafide Request Form and fill in your full name, SOET branch, semester, roll number, and purpose.',
      'Attach the required documents and get it signed by your Class Advisor / HOD if requested.',
      'Submit the form at the SOET Academic Cell / Student Section counter.',
      'Collect your signed Bonafide Certificate after processing (typically 1–2 working days).'
    ],
    docs: ['Student ID card photocopy', 'Latest semester fee receipt', 'Passport-size photograph (if needed for passport/loan)', 'Application letter stating purpose']
  },
  {
    id: 'leave',
    category: 'Academics',
    title: 'How to apply for regular or medical leave',
    summary: 'Submit proper leave approval so your attendance records are updated cleanly.',
    keywords: ['leave', 'medical', 'absent', 'sick', 'application', 'hod', 'advisor', 'attendance'],
    office: 'Department Office (SOET)',
    location: 'Respective Branch Department Office',
    hoursLabel: 'Mon–Sat, 9:30 AM – 4:30 PM',
    openTime: [9, 30, 16, 30],
    lastVerified: '2026-12-01',
    formName: 'Student Leave Application Format',
    steps: [
      'Write a leave application addressed to your HOD mentioning dates, reason, branch, semester, and roll number.',
      'Attach supporting proof (for medical leave: doctor prescription and fitness certificate).',
      'Get it signed by your Faculty Advisor / Mentor first, then submit to the Department Office.',
      'Keep a photo of the approved copy for your attendance record.'
    ],
    docs: ['Written leave application', 'Medical certificate & prescription (for medical leave)', 'Parent/guardian consent note (if staying away multiple days)']
  },
  {
    id: 'fee-receipt',
    category: 'Fees',
    title: 'Duplicate or stamped Semester Fee Receipt',
    summary: 'Needed for scholarship portals, reimbursement, or lost receipt recovery.',
    keywords: ['fee', 'receipt', 'duplicate', 'payment', 'accounts', 'challan', 'tuition', 'lost receipt'],
    office: 'Accounts & Finance Counter',
    location: 'Main Admin Block (verify counter #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:00 PM',
    openTime: [10, 0, 16, 0],
    lastVerified: '2026-11-28',
    formName: 'Duplicate Receipt Request Form',
    steps: [
      'Bring proof of payment (online transaction screenshot, bank statement, or UTR/reference number).',
      'Write a short request specifying the semester, amount paid, and payment date.',
      'Submit it at the Accounts Counter for verification.',
      'Collect the stamped duplicate receipt or updated payment printout.'
    ],
    docs: ['Student ID card', 'Payment proof / UTR transaction screenshot', 'Short application addressed to Accounts Officer']
  },
  {
    id: 'id-card',
    category: 'Library & IT',
    title: 'Lost or damaged University ID Card replacement',
    summary: 'Steps to reissue your DRIEMS University SOET ID card.',
    keywords: ['id card', 'identity', 'lost id', 'duplicate id', 'damaged', 'reissue', 'smart card'],
    office: 'Student Section / Admin Office',
    location: 'Admin Block (verify counter #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-25',
    formName: 'Duplicate ID Card Requisition',
    steps: [
      'Report the lost card and file an application for reissue mentioning your roll number and branch.',
      'If lost outside campus, check whether a general diary/declaration note is required.',
      'Pay the applicable reissue fee at the Accounts Counter and attach the receipt.',
      'Submit the form with a recent passport-size photo to collect your new card when notified.'
    ],
    docs: ['Reissue fee payment receipt', 'Recent passport-size photograph', 'Written application / damaged old card (if replacing)']
  },
  {
    id: 'exam-form',
    category: 'Exams',
    title: 'Semester Exam Form fill-up process',
    summary: 'Avoid late fees by submitting your regular semester examination form on time.',
    keywords: ['exam', 'exam form', 'semester exam', 'admit card', 'registration', 'late fee', 'regular'],
    office: 'Examination Cell (SOET)',
    location: 'Exam Section (verify block & room)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-12-01',
    formName: null,
    steps: [
      'Log in to the student ERP / exam portal once the Exam Cell publishes the semester notice.',
      'Verify all subjects, subject codes, and personal details before locking the form.',
      'Complete exam fee payment online or at the Accounts Counter and save the receipt.',
      'Submit the signed printout (if required by your notice) to the Department / Exam Cell before the deadline.'
    ],
    docs: ['ERP printout of exam form', 'Exam fee payment receipt', 'Clearance of previous semester dues (if required)']
  },
  {
    id: 'back-paper',
    category: 'Exams',
    title: 'Back paper / arrear exam registration',
    summary: 'How to register to clear pending backlogs in the upcoming exam cycle.',
    keywords: ['back', 'backlog', 'arrear', 'supplementary', 'fail', 'repeat', 'clear paper'],
    office: 'Examination Cell',
    location: 'Exam Section (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-26',
    formName: null,
    steps: [
      'Watch for the official back-paper registration circular for your semester.',
      'Select the exact pending subject codes carefully on the portal (check old grade sheet).',
      'Pay the per-paper examination fee and save the receipt.',
      'Confirm registration status appears as "Submitted / Approved" before the closing date.'
    ],
    docs: ['Previous grade sheet / backlog list', 'Fee payment receipt', 'Student ID card']
  },
  {
    id: 'revaluation',
    category: 'Exams',
    title: 'Revaluation / rechecking of answer scripts',
    summary: 'Request rechecking if your semester result looks lower than expected.',
    keywords: ['revaluation', 'rechecking', 'retotalling', 'marks', 'result', 'script', 'photocopy'],
    office: 'Examination Cell',
    location: 'Exam Section (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-22',
    formName: 'Revaluation / Rechecking Form',
    steps: [
      'Check the revaluation deadline immediately after results are declared (usually a short window).',
      'Fill out the revaluation/rechecking form with the exact subject code and paper title.',
      'Pay the required fee per paper and attach the receipt.',
      'Submit to the Examination Cell and keep the acknowledgement slip.'
    ],
    docs: ['Published result printout', 'Fee payment receipt', 'Signed application form']
  },
  {
    id: 'bus-pass',
    category: 'Hostel & Transport',
    title: 'College Bus Pass registration or renewal',
    summary: 'Apply for a new bus route pass or renew for the new semester.',
    keywords: ['bus', 'transport', 'bus pass', 'route', 'renewal', 'shuttle', 'commute'],
    office: 'Transport Office',
    location: 'Transport Cell (verify location)',
    hoursLabel: 'Mon–Sat, 9:30 AM – 4:00 PM',
    openTime: [9, 30, 16, 0],
    lastVerified: '2026-11-30',
    formName: 'Transport / Bus Pass Form',
    steps: [
      'Check the available bus route list and exact pickup stop near your area.',
      'Pay the semester/annual transport fee at the Accounts Counter or portal.',
      'Submit the transport form along with the fee receipt and passport photo.',
      'Collect your stamped bus pass card before boarding.'
    ],
    docs: ['Transport fee receipt', 'Student ID card photocopy', '1 passport-size photograph']
  },
  {
    id: 'hostel-outpass',
    category: 'Hostel & Transport',
    title: 'Hostel Outpass / Home-leave permission',
    summary: 'How hostelers get permission to leave campus overnight or for weekends.',
    keywords: ['hostel', 'outpass', 'warden', 'gate pass', 'home leave', 'night out', 'permission'],
    office: 'Hostel Warden Office',
    location: 'Respective Boys/Girls Hostel Office',
    hoursLabel: 'Daily, 9:00 AM – 7:00 PM',
    openTime: [9, 0, 19, 0],
    lastVerified: '2026-11-29',
    formName: 'Hostel Outpass Slip',
    steps: [
      'Fill the outpass slip (or hostel app request) with departure time, return date, and destination.',
      'Have your parent/guardian confirm permission by phone call if leaving overnight.',
      'Get the slip signed by your Hostel Warden.',
      'Show the signed outpass at the hostel/main gate register while exiting and returning.'
    ],
    docs: ['Hostel ID / University ID card', 'Filled outpass slip', 'Parent contact details for verification']
  },
  {
    id: 'scholarship',
    category: 'Fees',
    title: 'Scholarship form verification (State / NSP)',
    summary: 'Get your college-level verification done for state or central scholarships.',
    keywords: ['scholarship', 'nsp', 'state scholarship', 'verification', 'institute nodal', 'post matric', 'stipend'],
    office: 'Scholarship Cell / Nodal Officer',
    location: 'Admin Block (verify room #)',
    hoursLabel: 'Mon–Sat, 10:30 AM – 4:00 PM',
    openTime: [10, 30, 16, 0],
    lastVerified: '2026-12-02',
    formName: null,
    steps: [
      'Complete the online scholarship application on the official portal and take a clear printout.',
      'Attach self-attested copies of income, caste/category (if applicable), marksheets, and bank passbook.',
      'Submit the complete packet to the Scholarship Cell before the institute deadline.',
      'Track your portal status to confirm "Verified by Institute" appears.'
    ],
    docs: ['Printed online scholarship form', 'Income & caste/category certificate (if applicable)', 'Previous semester marksheet', 'Bank passbook first page & Aadhaar copy', 'Fee receipt / Bonafide certificate']
  },
  {
    id: 'internship-noc',
    category: 'Certificates',
    title: 'Internship or Industrial Training NOC',
    summary: 'No Objection Certificate needed before joining summer/winter internships.',
    keywords: ['noc', 'internship', 'training', 'no objection', 'industrial', 'summer training', 'placement'],
    office: 'Department Office / Training & Placement Cell',
    location: 'SOET Department & T&P Cell',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-27',
    formName: 'Internship NOC Request Format',
    steps: [
      'Get the offer letter or confirmation email from the company/organization.',
      'Write an application mentioning company name, start/end dates, and mode (online/offline).',
      'Get approval from your Department HOD and Training & Placement coordinator.',
      'Collect the signed NOC on university letterhead from the Student Section / Department.'
    ],
    docs: ['Company internship offer letter / mail', 'Application approved by HOD', 'Student ID card copy']
  },
  {
    id: 'library-nodues',
    category: 'Library & IT',
    title: 'Library No-Dues Clearance',
    summary: 'Required before final exams, degree collection, or leaving the university.',
    keywords: ['library', 'no dues', 'clearance', 'book return', 'fine', 'central library'],
    office: 'Central Library Circulation Desk',
    location: 'Library Building (verify counter #)',
    hoursLabel: 'Mon–Sat, 9:00 AM – 5:00 PM',
    openTime: [9, 0, 17, 0],
    lastVerified: '2026-11-24',
    formName: 'No-Dues Clearance Form',
    steps: [
      'Return all borrowed library books and magazines to the circulation counter.',
      'Check for any pending overdue fines and clear them if applicable.',
      'Present your library/student ID card along with the clearance form.',
      'Get the official "No Dues" stamp and librarian signature.'
    ],
    docs: ['All issued library books', 'Library card / Student ID card', 'No-dues clearance sheet']
  },
  {
    id: 'tc-migration',
    category: 'Certificates',
    title: 'Transfer Certificate (TC) & Migration Certificate',
    summary: 'Needed when graduating, transferring, or applying for higher studies.',
    keywords: ['tc', 'transfer certificate', 'migration', 'clc', 'leaving', 'higher studies', 'exit'],
    office: 'Student Section / Controller of Examinations',
    location: 'Admin Block (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:00 PM',
    openTime: [10, 0, 16, 0],
    lastVerified: '2026-11-20',
    formName: 'TC & Migration Application Form',
    steps: [
      'Complete full No-Dues clearance from Department, Library, Hostel (if applicable), Accounts, and Sports.',
      'Submit the TC/Migration application form along with final marksheet copies.',
      'Pay the prescribed certificate fee (if applicable) and attach the receipt.',
      'Collect the original TC/Migration in person with your ID proof.'
    ],
    docs: ['Completed No-Dues form', 'Final/latest grade sheets', 'Fee receipt (if applicable)', 'Valid photo ID card']
  },
  {
    id: 'provisional',
    category: 'Certificates',
    title: 'Provisional Certificate after final semester',
    summary: 'Temporary degree proof used for jobs and higher studies before convocation.',
    keywords: ['provisional', 'degree', 'convocation', 'final year', 'pass certificate', 'graduation'],
    office: 'Examination Cell',
    location: 'Exam Section (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:00 PM',
    openTime: [10, 0, 16, 0],
    lastVerified: '2026-11-20',
    formName: 'Provisional Certificate Request',
    steps: [
      'Confirm all 8 semesters are cleared with zero pending backlogs.',
      'Submit the Provisional Certificate request form with your final semester grade sheet copy.',
      'Attach your No-Dues clearance if it is your first exit certificate request.',
      'Collect the certificate after verification from the Exam Cell.'
    ],
    docs: ['8th semester result / all grade sheets', 'No-Dues clearance slip', 'Student ID card photocopy']
  },
  {
    id: 'transcript',
    category: 'Certificates',
    title: 'Official Academic Transcript request',
    summary: 'Consolidated record of all semesters for MS/MBA admissions or employers.',
    keywords: ['transcript', 'consolidated', 'marksheet', 'abroad', 'ms', 'mba', 'wes', 'verification'],
    office: 'Controller of Examinations Office',
    location: 'Admin Block (verify room #)',
    hoursLabel: 'Mon–Sat, 10:30 AM – 4:00 PM',
    openTime: [10, 30, 16, 0],
    lastVerified: '2026-11-18',
    formName: 'Academic Transcript Application',
    steps: [
      'Bring clear photocopies of every semester grade sheet in order.',
      'Fill the transcript form noting how many sealed envelopes/copies you need.',
      'Pay the transcript fee at the Accounts Counter and attach the receipt.',
      'Allow several working days for verification and sealing by the CoE office.'
    ],
    docs: ['Photocopies of all semester grade sheets', 'Transcript fee receipt', 'Passport/ID proof copy']
  },
  {
    id: 'attendance-shortage',
    category: 'Academics',
    title: 'What to do about low attendance / condonation',
    summary: 'Check your options early before exam hall-ticket generation.',
    keywords: ['attendance', 'shortage', 'condonation', '75%', 'debarred', 'low attendance', 'hall ticket'],
    office: 'Department HOD & Dean SOET',
    location: 'Respective SOET Department Office',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-29',
    formName: null,
    steps: [
      'Check your subject-wise attendance percentage regularly on the ERP portal.',
      'If you missed classes for genuine medical or event reasons, gather proof immediately.',
      'Meet your Faculty Advisor and HOD before the pre-exam attendance freeze date.',
      'Submit a formal explanation/condonation application if permitted under university rules.'
    ],
    docs: ['ERP attendance screenshot', 'Medical certificates or official event participation letters', 'Written explanation addressed to HOD']
  },
  {
    id: 'erp-wifi',
    category: 'Library & IT',
    title: 'ERP login or Campus Wi-Fi password reset',
    summary: 'Get back into your student portal or campus network account.',
    keywords: ['erp', 'wifi', 'wi-fi', 'password', 'reset', 'login', 'portal', 'email', 'it helpdesk'],
    office: 'IT / Computer Center Helpdesk',
    location: 'SOET Computer Center (verify room #)',
    hoursLabel: 'Mon–Sat, 9:30 AM – 4:30 PM',
    openTime: [9, 30, 16, 30],
    lastVerified: '2026-12-01',
    formName: null,
    steps: [
      'Try the "Forgot Password" option on the ERP login screen first using your registered email/phone.',
      'If locked out or using the wrong registered number, visit the IT Helpdesk in person.',
      'Carry your student ID card so staff can verify your identity and reset credentials.',
      'Update your password right away and save a recovery email.'
    ],
    docs: ['Student ID card', 'University roll number / registration number', 'Active mobile number for OTP']
  },
  {
    id: 'anti-ragging',
    category: 'Hostel & Transport',
    title: 'Anti-Ragging Affidavit submission',
    summary: 'Mandatory online undertaking submitted at the start of the academic year.',
    keywords: ['anti ragging', 'antiragging', 'affidavit', 'undertaking', 'freshers', 'ugc', 'hostel form'],
    office: 'Student Affairs / Admin Cell',
    location: 'Admin Block (verify counter #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:30 PM',
    openTime: [10, 0, 16, 30],
    lastVerified: '2026-11-15',
    formName: null,
    steps: [
      'Visit the official national anti-ragging portal (antiragging.in) and fill both student and parent details.',
      'Download the generated PDF affidavit containing your reference number.',
      'Sign both copies (student and parent/guardian) and submit to the Student Section or Department.',
      'Save the reference ID screenshot in your phone for future checks.'
    ],
    docs: ['Signed Anti-Ragging PDF printout', 'Reference number screenshot', 'Parent/guardian details']
  },
  {
    id: 'branch-change',
    category: 'Academics',
    title: 'Branch / specialization change inquiry',
    summary: 'Check eligibility, cutoffs, and notice window for SOET branch upgrades.',
    keywords: ['branch change', 'slide', 'upgrade', 'department change', 'cgpa', 'cse', 'transfer branch'],
    office: 'SOET Academic Cell / Dean Office',
    location: 'SOET Academic Block (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:00 PM',
    openTime: [10, 0, 16, 0],
    lastVerified: '2026-11-19',
    formName: null,
    steps: [
      'Branch change usually opens only after 1st-year results and depends on seat availability and university rules.',
      'Confirm you have no pending backlogs and meet the published CGPA criteria.',
      'Watch for the official SOET circular and submit the preference form before the deadline.',
      'Check the final merit list before moving to a new department.'
    ],
    docs: ['1st-year grade sheets', 'Branch change request form (when notified)', 'Student ID card']
  },
  {
    id: 'fee-installment',
    category: 'Fees',
    title: 'Fee installment or extension request',
    summary: 'How to formally request extra time for semester fee payment.',
    keywords: ['installment', 'extension', 'late fee', 'finance', 'fee waiver', 'time extension', 'due date'],
    office: 'Accounts / Registrar Office',
    location: 'Main Admin Block (verify room #)',
    hoursLabel: 'Mon–Sat, 10:00 AM – 4:00 PM',
    openTime: [10, 0, 16, 0],
    lastVerified: '2026-11-23',
    formName: null,
    steps: [
      'Write a formal request letter stating the exact amount pending, genuine reason, and promised payment date.',
      'Get it signed by your parent/guardian and recommended by your Department HOD if required.',
      'Submit the letter to the Accounts / Registrar Office before the final due date (not after).',
      'Keep an acknowledgement copy once approved.'
    ],
    docs: ['Formal request letter', 'Supporting proof (if applicable)', 'Previous fee receipt copy']
  }
];