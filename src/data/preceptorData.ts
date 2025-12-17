// Preceptor-specific mock data

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  avatar?: string;
  initials: string;
  role: string;
  specialty: string;
  yearsOfExperience: string;
  certifications: string[];
  location: string;
  availability: string;
  matchScore: number;
  skills: string[];
  summary: string;
  education: string;
  resumeUrl?: string;
  coverLetterUrl?: string;
  appliedDate: string;
  status: 'new' | 'reviewing' | 'interview' | 'offer' | 'hired' | 'rejected';
}

export interface PreceptorJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: string;
  applicantsCount: number;
  status: 'active' | 'paused' | 'closed';
  description: string;
  requirements: string[];
  urgency: 'normal' | 'urgent';
}

export interface ScheduledInterview {
  id: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobTitle: string;
  date: string;
  time: string;
  type: 'phone' | 'video' | 'in-person';
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

// Mock Candidates
export const mockCandidates: Candidate[] = [
  {
    id: 'c1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    initials: 'SJ',
    role: 'Surgical Technologist',
    specialty: 'Operating Room',
    yearsOfExperience: '5-7 years',
    certifications: ['CST', 'BLS', 'ACLS'],
    location: 'New York, NY',
    availability: 'Immediate',
    matchScore: 95,
    skills: ['Sterile Technique', 'Instrument Handling', 'Patient Prep', 'Team Communication'],
    summary: 'Dedicated Surgical Technologist with over 6 years of experience in fast-paced operating room environments. Skilled in a variety of surgical procedures including orthopedic, cardiovascular, and general surgery.',
    education: 'Associate Degree in Surgical Technology',
    appliedDate: '2 days ago',
    status: 'new',
  },
  {
    id: 'c2',
    firstName: 'Michael',
    lastName: 'Chen',
    email: 'michael.chen@email.com',
    phone: '(555) 234-5678',
    initials: 'MC',
    role: 'Phlebotomy Technician',
    specialty: 'Blood Collection',
    yearsOfExperience: '3-5 years',
    certifications: ['CPT', 'BLS'],
    location: 'Los Angeles, CA',
    availability: '2 weeks notice',
    matchScore: 88,
    skills: ['Venipuncture', 'Specimen Processing', 'Patient Care', 'Lab Safety'],
    summary: 'Experienced Phlebotomy Technician with excellent patient care skills and a track record of accurate specimen collection. Proficient in both adult and pediatric venipuncture.',
    education: 'Certified Phlebotomy Technician Program',
    appliedDate: '3 days ago',
    status: 'reviewing',
  },
  {
    id: 'c3',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    email: 'emily.rodriguez@email.com',
    phone: '(555) 345-6789',
    initials: 'ER',
    role: 'Medical Assistant',
    specialty: 'Clinical & Administrative',
    yearsOfExperience: '2-3 years',
    certifications: ['CMA', 'BLS', 'CPR'],
    location: 'Chicago, IL',
    availability: 'Immediate',
    matchScore: 92,
    skills: ['Vital Signs', 'EHR Systems', 'Patient Scheduling', 'Insurance Verification'],
    summary: 'Versatile Medical Assistant with strong clinical and administrative skills. Experienced with Epic and Cerner EHR systems. Known for exceptional patient rapport.',
    education: 'Certificate in Medical Assisting',
    appliedDate: '1 day ago',
    status: 'new',
  },
  {
    id: 'c4',
    firstName: 'David',
    lastName: 'Thompson',
    email: 'david.thompson@email.com',
    phone: '(555) 456-7890',
    initials: 'DT',
    role: 'Registered Nurse',
    specialty: 'ICU / Critical Care',
    yearsOfExperience: '7-10 years',
    certifications: ['RN', 'CCRN', 'BLS', 'ACLS', 'PALS'],
    location: 'Houston, TX',
    availability: '1 month notice',
    matchScore: 97,
    skills: ['Critical Care', 'Ventilator Management', 'Medication Administration', 'Patient Assessment'],
    summary: 'Highly skilled ICU Registered Nurse with 8+ years of experience in critical care settings. Expertise in managing complex patient cases and leading code responses.',
    education: 'Bachelor of Science in Nursing',
    appliedDate: '5 days ago',
    status: 'interview',
  },
  {
    id: 'c5',
    firstName: 'Jessica',
    lastName: 'Martinez',
    email: 'jessica.martinez@email.com',
    phone: '(555) 567-8901',
    initials: 'JM',
    role: 'Surgical Technologist',
    specialty: 'Orthopedic Surgery',
    yearsOfExperience: '3-5 years',
    certifications: ['CST', 'BLS'],
    location: 'Miami, FL',
    availability: 'Immediate',
    matchScore: 85,
    skills: ['Orthopedic Procedures', 'Sterile Technique', 'Equipment Setup', 'Documentation'],
    summary: 'Detail-oriented Surgical Technologist specializing in orthopedic procedures. Strong knowledge of orthopedic instruments and implants.',
    education: 'Associate Degree in Surgical Technology',
    appliedDate: '1 week ago',
    status: 'reviewing',
  },
];

// Mock Job Postings (by preceptor)
export const mockPreceptorJobs: PreceptorJob[] = [
  {
    id: 'pj1',
    title: 'Surgical Technologist',
    company: 'Metro General Hospital',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$55,000 - $70,000',
    postedAt: '2 days ago',
    applicantsCount: 24,
    status: 'active',
    urgency: 'urgent',
    description: 'Seeking an experienced Surgical Technologist to join our dynamic OR team. Must have strong sterile technique and experience with multiple surgical specialties.',
    requirements: ['CST certification', 'BLS required', 'ACLS preferred', '2+ years experience'],
  },
  {
    id: 'pj2',
    title: 'Phlebotomy Technician',
    company: 'Metro General Hospital',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$35,000 - $45,000',
    postedAt: '5 days ago',
    applicantsCount: 18,
    status: 'active',
    urgency: 'normal',
    description: 'Looking for a skilled Phlebotomy Technician to join our laboratory team. Must be comfortable with high-volume blood draws and specimen processing.',
    requirements: ['CPT certification', 'BLS required', '1+ year experience preferred'],
  },
  {
    id: 'pj3',
    title: 'Medical Assistant',
    company: 'Downtown Family Practice',
    location: 'Brooklyn, NY',
    type: 'Part-time',
    salary: '$20 - $25/hour',
    postedAt: '1 week ago',
    applicantsCount: 12,
    status: 'active',
    urgency: 'normal',
    description: 'Family practice seeking a friendly and efficient Medical Assistant. Both clinical and administrative duties required.',
    requirements: ['CMA or RMA preferred', 'EHR experience', 'Excellent communication skills'],
  },
];

// Mock Scheduled Interviews
export const mockScheduledInterviews: ScheduledInterview[] = [
  {
    id: 'si1',
    candidateId: 'c4',
    candidateName: 'David Thompson',
    jobId: 'pj1',
    jobTitle: 'Surgical Technologist',
    date: '2025-01-15',
    time: '10:00 AM',
    type: 'video',
    status: 'scheduled',
    notes: 'Strong candidate with ICU experience. Discuss transition to OR.',
  },
  {
    id: 'si2',
    candidateId: 'c1',
    candidateName: 'Sarah Johnson',
    jobId: 'pj1',
    jobTitle: 'Surgical Technologist',
    date: '2025-01-16',
    time: '2:00 PM',
    type: 'in-person',
    status: 'scheduled',
  },
];

// Interview Types
export const interviewTypes = [
  { id: 'phone', label: 'Phone Interview' },
  { id: 'video', label: 'Video Interview' },
  { id: 'in-person', label: 'In-Person Interview' },
];

// Onboarding Checklist Items
export const onboardingChecklistItems = [
  { id: 'agreement', label: 'Read and sign the employment agreement', required: true },
  { id: 'background', label: 'Complete background check authorization', required: true },
  { id: 'drug-test', label: 'Schedule drug screening appointment', required: true },
  { id: 'orientation', label: 'Confirm orientation date', required: true },
  { id: 'uniform', label: 'Submit uniform size preferences', required: false },
  { id: 'parking', label: 'Request parking pass', required: false },
];

// Document Upload Categories
export const documentCategories = [
  { id: 'resume', label: 'Resume / CV', icon: 'document-text' },
  { id: 'id', label: 'ID Card or Photo', icon: 'card' },
  { id: 'certifications', label: 'Certifications', icon: 'ribbon' },
  { id: 'bank', label: 'Bank Details (Direct Deposit)', icon: 'cash' },
  { id: 'esign', label: 'E-Sign Employment Letter', icon: 'create' },
];

// Helper functions
export function getCandidateById(id: string): Candidate | undefined {
  return mockCandidates.find(c => c.id === id);
}

export function getJobById(id: string): PreceptorJob | undefined {
  return mockPreceptorJobs.find(j => j.id === id);
}

export function getCandidatesForJob(jobId: string): Candidate[] {
  // In real app, this would filter by job application
  // For now, return all candidates
  return mockCandidates;
}

export function getMatchingCandidates(specialty?: string): Candidate[] {
  if (!specialty) return mockCandidates;
  return mockCandidates.filter(c => 
    c.specialty.toLowerCase().includes(specialty.toLowerCase()) ||
    c.role.toLowerCase().includes(specialty.toLowerCase())
  );
}


