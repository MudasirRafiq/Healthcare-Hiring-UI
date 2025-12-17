// Courses and Career Path Data for Grow Skills feature

export interface Course {
  id: string;
  provider: string;
  name: string;
  modality: 'Online' | 'In-Person' | 'Hybrid';
  duration: string;
  matchPercent: number;
  description: string;
  skills: string[];
  price: string;
  targetPositions: string[]; // Which future positions this course helps with
  fromPositions: string[]; // Which current positions can benefit
}

export interface CareerPosition {
  id: string;
  title: string;
  level: number; // 1 = entry, 2 = mid, 3 = senior, 4 = advanced
  category: string;
  description: string;
}

// Current Position Options
export const currentPositions: CareerPosition[] = [
  { id: 'none', title: 'No Healthcare Experience', level: 0, category: 'entry', description: 'New to healthcare industry' },
  { id: 'student', title: 'Healthcare Student', level: 1, category: 'entry', description: 'Currently studying healthcare' },
  { id: 'cna', title: 'Certified Nursing Assistant (CNA)', level: 1, category: 'nursing', description: 'Entry-level patient care' },
  { id: 'ma', title: 'Medical Assistant', level: 1, category: 'clinical', description: 'Clinical and administrative support' },
  { id: 'phlebotomist', title: 'Phlebotomy Technician', level: 1, category: 'laboratory', description: 'Blood collection specialist' },
  { id: 'emt', title: 'EMT / Paramedic', level: 2, category: 'emergency', description: 'Emergency medical services' },
  { id: 'lpn', title: 'Licensed Practical Nurse (LPN)', level: 2, category: 'nursing', description: 'Basic nursing care' },
  { id: 'surgical_tech', title: 'Surgical Technologist', level: 2, category: 'surgical', description: 'Operating room support' },
  { id: 'rn', title: 'Registered Nurse (RN)', level: 3, category: 'nursing', description: 'Professional nursing care' },
  { id: 'rad_tech', title: 'Radiology Technician', level: 2, category: 'imaging', description: 'Medical imaging specialist' },
];

// Future Position Goals
export const futurePositions: CareerPosition[] = [
  { id: 'cna', title: 'Certified Nursing Assistant (CNA)', level: 1, category: 'nursing', description: 'Start your nursing career' },
  { id: 'phlebotomist', title: 'Phlebotomy Technician', level: 1, category: 'laboratory', description: 'Specialize in blood collection' },
  { id: 'ma', title: 'Medical Assistant', level: 1, category: 'clinical', description: 'Clinical and admin versatility' },
  { id: 'surgical_tech', title: 'Surgical Technologist', level: 2, category: 'surgical', description: 'Work in operating rooms' },
  { id: 'lpn', title: 'Licensed Practical Nurse (LPN)', level: 2, category: 'nursing', description: 'Advance in nursing' },
  { id: 'emt', title: 'EMT / Paramedic', level: 2, category: 'emergency', description: 'Emergency response career' },
  { id: 'rad_tech', title: 'Radiology Technician', level: 2, category: 'imaging', description: 'Medical imaging career' },
  { id: 'rn', title: 'Registered Nurse (RN)', level: 3, category: 'nursing', description: 'Professional nursing license' },
  { id: 'nurse_practitioner', title: 'Nurse Practitioner', level: 4, category: 'nursing', description: 'Advanced practice nursing' },
  { id: 'healthcare_admin', title: 'Healthcare Administrator', level: 3, category: 'admin', description: 'Healthcare management' },
];

// Healthtech Academy Courses Only
export const coursesData: Course[] = [
  {
    id: 'hta-cna',
    provider: 'Healthtech Academy',
    name: 'Certified Nursing Assistant (CNA) Program',
    modality: 'Hybrid',
    duration: '4-6 weeks',
    matchPercent: 0,
    description: 'Comprehensive CNA training covering patient care, vital signs, hygiene assistance, and communication skills. Includes clinical rotations at partner facilities.',
    skills: ['Patient Care', 'Vital Signs', 'Hygiene Assistance', 'Medical Terminology', 'Communication'],
    price: '$1,299',
    targetPositions: ['cna'],
    fromPositions: ['none', 'student'],
  },
  {
    id: 'hta-phlebotomy',
    provider: 'Healthtech Academy',
    name: 'Phlebotomy Technician Certification',
    modality: 'Hybrid',
    duration: '6-8 weeks',
    matchPercent: 0,
    description: 'Master venipuncture techniques, specimen handling, and patient interaction. Prepare for national certification exams.',
    skills: ['Venipuncture', 'Specimen Handling', 'Patient Communication', 'Lab Safety', 'Documentation'],
    price: '$1,499',
    targetPositions: ['phlebotomist'],
    fromPositions: ['none', 'student', 'cna', 'ma'],
  },
  {
    id: 'hta-ma',
    provider: 'Healthtech Academy',
    name: 'Medical Assistant Diploma Program',
    modality: 'Hybrid',
    duration: '12-16 weeks',
    matchPercent: 0,
    description: 'Dual training in clinical and administrative medical assisting. Learn patient care, EHR systems, billing, and front office management.',
    skills: ['Clinical Procedures', 'EHR Systems', 'Medical Billing', 'Patient Scheduling', 'Vital Signs'],
    price: '$3,499',
    targetPositions: ['ma'],
    fromPositions: ['none', 'student', 'cna'],
  },
  {
    id: 'hta-surgical-tech',
    provider: 'Healthtech Academy',
    name: 'Surgical Technologist Certification',
    modality: 'Hybrid',
    duration: '12-14 weeks',
    matchPercent: 0,
    description: 'Comprehensive training for surgical technologists. Learn sterile techniques, surgical procedures, instrument handling, and OR protocols.',
    skills: ['Sterile Technique', 'Surgical Instruments', 'OR Procedures', 'Anatomy', 'Team Coordination'],
    price: '$4,999',
    targetPositions: ['surgical_tech'],
    fromPositions: ['none', 'student', 'cna', 'ma', 'phlebotomist', 'lpn'],
  },
  {
    id: 'hta-emt',
    provider: 'Healthtech Academy',
    name: 'Emergency Medical Technician (EMT) Program',
    modality: 'In-Person',
    duration: '10-12 weeks',
    matchPercent: 0,
    description: 'Intensive EMT training covering emergency response, trauma care, patient assessment, and ambulance operations.',
    skills: ['Emergency Response', 'Trauma Care', 'Patient Assessment', 'CPR/AED', 'Medical Equipment'],
    price: '$2,999',
    targetPositions: ['emt'],
    fromPositions: ['none', 'student', 'cna', 'ma'],
  },
  {
    id: 'hta-lpn-bridge',
    provider: 'Healthtech Academy',
    name: 'LPN Bridge Program',
    modality: 'Hybrid',
    duration: '6-9 months',
    matchPercent: 0,
    description: 'Accelerated program for CNAs and Medical Assistants to become Licensed Practical Nurses. Includes clinical rotations.',
    skills: ['Nursing Fundamentals', 'Medication Administration', 'Patient Assessment', 'Care Planning', 'Documentation'],
    price: '$8,999',
    targetPositions: ['lpn'],
    fromPositions: ['cna', 'ma', 'phlebotomist', 'emt'],
  },
  {
    id: 'hta-rad-tech',
    provider: 'Healthtech Academy',
    name: 'Radiology Technician Program',
    modality: 'Hybrid',
    duration: '18-24 months',
    matchPercent: 0,
    description: 'Comprehensive radiology training covering X-ray, CT, and imaging equipment operation. Prepare for ARRT certification.',
    skills: ['Medical Imaging', 'X-Ray Operation', 'Patient Positioning', 'Radiation Safety', 'Image Quality'],
    price: '$12,999',
    targetPositions: ['rad_tech'],
    fromPositions: ['none', 'student', 'cna', 'ma', 'emt'],
  },
  {
    id: 'hta-rn-prep',
    provider: 'Healthtech Academy',
    name: 'RN Readiness & NCLEX Prep Program',
    modality: 'Online',
    duration: '8-12 weeks',
    matchPercent: 0,
    description: 'Comprehensive NCLEX preparation for aspiring RNs. Includes practice exams, study materials, and test-taking strategies.',
    skills: ['NCLEX Preparation', 'Nursing Theory', 'Clinical Reasoning', 'Test Strategies', 'Time Management'],
    price: '$1,999',
    targetPositions: ['rn'],
    fromPositions: ['lpn', 'student'],
  },
  {
    id: 'hta-healthcare-admin',
    provider: 'Healthtech Academy',
    name: 'Healthcare Administration Certificate',
    modality: 'Online',
    duration: '12-16 weeks',
    matchPercent: 0,
    description: 'Learn healthcare management, policy, finance, and operations. Prepare for leadership roles in healthcare organizations.',
    skills: ['Healthcare Management', 'Medical Billing', 'Compliance', 'Leadership', 'Healthcare Policy'],
    price: '$3,999',
    targetPositions: ['healthcare_admin'],
    fromPositions: ['rn', 'lpn', 'ma', 'surgical_tech', 'rad_tech'],
  },
  {
    id: 'hta-np-prep',
    provider: 'Healthtech Academy',
    name: 'Nurse Practitioner Prep Program',
    modality: 'Online',
    duration: '16-20 weeks',
    matchPercent: 0,
    description: 'Advanced preparation for RNs pursuing Nurse Practitioner certification. Covers advanced pharmacology, pathophysiology, and clinical skills.',
    skills: ['Advanced Assessment', 'Pharmacology', 'Pathophysiology', 'Clinical Decision Making', 'Patient Education'],
    price: '$5,999',
    targetPositions: ['nurse_practitioner'],
    fromPositions: ['rn'],
  },
];

// Function to get recommended courses based on current and future positions
export function getRecommendedCourses(
  currentPositionId: string,
  futurePositionId: string
): Course[] {
  return coursesData
    .filter((course) => {
      // Course should help reach the future position
      const helpsReachGoal = course.targetPositions.includes(futurePositionId);
      // Course should be appropriate for current position
      const appropriateForCurrent = course.fromPositions.includes(currentPositionId);
      return helpsReachGoal && appropriateForCurrent;
    })
    .map((course) => ({
      ...course,
      matchPercent: calculateMatchPercent(currentPositionId, futurePositionId, course),
    }))
    .sort((a, b) => b.matchPercent - a.matchPercent);
}

// Calculate match percentage based on position gap and course relevance
function calculateMatchPercent(
  currentId: string,
  futureId: string,
  course: Course
): number {
  const current = currentPositions.find((p) => p.id === currentId);
  const future = futurePositions.find((p) => p.id === futureId);
  
  if (!current || !future) return 70;
  
  // Base match score
  let score = 85;
  
  // Bonus for direct path courses
  if (course.targetPositions[0] === futureId) {
    score += 10;
  }
  
  // Adjust based on level gap (smaller gap = higher match)
  const levelGap = future.level - current.level;
  if (levelGap <= 1) {
    score += 5;
  } else if (levelGap > 2) {
    score -= 5;
  }
  
  // Category alignment bonus
  if (current.category === future.category) {
    score += 3;
  }
  
  return Math.min(Math.max(score, 70), 98);
}

// Enhanced Job type (keeping for compatibility)
export interface EnhancedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  postedAt: string;
  postedDaysAgo: number;
  isUrgent: boolean;
  isRemote: boolean;
  category: string;
  matchPercent: number;
  description: string;
  requirements: string[];
  skills: string[];
  benefits: string[];
}

// Job categories for filtering
export const jobCategories = [
  { id: 'all', label: 'All' },
  { id: 'remote', label: 'Remote' },
  { id: 'surgical', label: 'Surgical' },
  { id: 'nursing', label: 'Nursing' },
  { id: 'laboratory', label: 'Laboratory' },
  { id: 'administrative', label: 'Administrative' },
];

// Empty enhanced jobs (removed since we're focusing on courses)
export const enhancedJobsData: EnhancedJob[] = [];
