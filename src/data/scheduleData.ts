// Mock data for Schedule & Preceptor features

export interface ScheduleEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:MM
  endTime: string; // HH:MM
  type: 'interview' | 'meeting' | 'preceptor' | 'personal';
  description?: string;
  preceptorId?: string;
  preceptorName?: string;
  isOnline?: boolean;
  meetingLink?: string;
}

export interface TimeSlot {
  time: string; // e.g., "9:00 AM"
  available: boolean;
}

export interface AvailabilityDay {
  date: string; // YYYY-MM-DD
  dayName: string; // e.g., "Mon"
  dayNumber: string; // e.g., "15"
  slots: TimeSlot[];
}

export interface Preceptor {
  id: string;
  name: string;
  title: string;
  specialty: string[];
  yearsExperience: number;
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  about: string;
  expertise: string[];
  avatar?: string;
  availability: AvailabilityDay[];
}

// Helper to get dates for the next 7 days
const getNextDays = (count: number): AvailabilityDay[] => {
  const days: AvailabilityDay[] = [];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const today = new Date();
  
  for (let i = 1; i <= count; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    days.push({
      date: date.toISOString().split('T')[0],
      dayName: dayNames[date.getDay()],
      dayNumber: date.getDate().toString(),
      slots: [
        { time: '9:00 AM', available: Math.random() > 0.3 },
        { time: '10:00 AM', available: Math.random() > 0.3 },
        { time: '11:00 AM', available: Math.random() > 0.5 },
        { time: '1:00 PM', available: Math.random() > 0.3 },
        { time: '2:00 PM', available: Math.random() > 0.4 },
        { time: '3:00 PM', available: Math.random() > 0.3 },
        { time: '4:00 PM', available: Math.random() > 0.5 },
      ],
    });
  }
  
  return days;
};

// Mock Preceptors Data
export const preceptorsData: Preceptor[] = [
  {
    id: 'prec-1',
    name: 'Prof. James Cooper',
    title: 'PhD in Anatomy',
    specialty: ['Medical Assistant', 'Anatomy'],
    yearsExperience: 10,
    hourlyRate: 125,
    rating: 4.3,
    reviewCount: 26,
    about: 'With over a decade of experience in medical education, I specialize in helping aspiring healthcare professionals master anatomical concepts and clinical skills. My approach combines theoretical knowledge with practical applications.',
    expertise: ['Sterile Technique', 'Anatomy', 'Clinical Procedures', 'Patient Care', 'Medical Terminology'],
    availability: getNextDays(5),
  },
  {
    id: 'prec-2',
    name: 'Dr. Sarah Mitchell',
    title: 'MD, Surgical Specialist',
    specialty: ['Surgical Technologist', 'Surgery'],
    yearsExperience: 15,
    hourlyRate: 150,
    rating: 4.8,
    reviewCount: 42,
    about: 'Board-certified surgeon with extensive experience training surgical technologists. I focus on operating room protocols, instrument handling, and sterile field management to prepare students for real-world surgical environments.',
    expertise: ['Surgical Instruments', 'OR Protocols', 'Sterile Field', 'Wound Care', 'Suturing'],
    availability: getNextDays(5),
  },
  {
    id: 'prec-3',
    name: 'Dr. Michael Chen',
    title: 'DNP, Emergency Medicine',
    specialty: ['EMT', 'Emergency Care'],
    yearsExperience: 12,
    hourlyRate: 135,
    rating: 4.6,
    reviewCount: 31,
    about: 'Emergency medicine specialist dedicated to training the next generation of first responders. My sessions cover trauma assessment, emergency protocols, and life-saving techniques essential for EMTs and paramedics.',
    expertise: ['Trauma Care', 'CPR/AED', 'Patient Assessment', 'Emergency Protocols', 'Ambulance Operations'],
    availability: getNextDays(5),
  },
  {
    id: 'prec-4',
    name: 'Prof. Linda Martinez',
    title: 'MSN, RN',
    specialty: ['Nursing', 'CNA'],
    yearsExperience: 18,
    hourlyRate: 110,
    rating: 4.9,
    reviewCount: 58,
    about: 'Passionate nursing educator with nearly two decades of clinical and teaching experience. I help CNAs and nursing students develop strong patient care skills, clinical judgment, and professional confidence.',
    expertise: ['Patient Care', 'Vital Signs', 'Medication Administration', 'Care Planning', 'Documentation'],
    availability: getNextDays(5),
  },
  {
    id: 'prec-5',
    name: 'Dr. Robert Williams',
    title: 'PhD, Laboratory Sciences',
    specialty: ['Phlebotomy', 'Laboratory'],
    yearsExperience: 8,
    hourlyRate: 95,
    rating: 4.4,
    reviewCount: 19,
    about: 'Laboratory sciences expert specializing in phlebotomy training. I provide hands-on guidance for venipuncture techniques, specimen handling, and laboratory safety procedures.',
    expertise: ['Venipuncture', 'Specimen Handling', 'Lab Safety', 'Blood Collection', 'Quality Control'],
    availability: getNextDays(5),
  },
  {
    id: 'prec-6',
    name: 'Dr. Amanda Foster',
    title: 'MHA, Healthcare Admin',
    specialty: ['Healthcare Administration', 'Management'],
    yearsExperience: 14,
    hourlyRate: 140,
    rating: 4.7,
    reviewCount: 35,
    about: 'Healthcare administration expert helping professionals transition into leadership roles. Sessions cover healthcare policy, operations management, compliance, and strategic planning.',
    expertise: ['Healthcare Policy', 'Operations', 'Compliance', 'Leadership', 'Strategic Planning'],
    availability: getNextDays(5),
  },
];

// Preceptor categories for filtering
export const preceptorCategories = [
  { id: 'all', label: 'All' },
  { id: 'medical-assistant', label: 'Medical Assistant' },
  { id: 'surgical-tech', label: 'Surgical Tech' },
  { id: 'nursing', label: 'Nursing' },
  { id: 'emt', label: 'EMT' },
  { id: 'phlebotomy', label: 'Phlebotomy' },
  { id: 'admin', label: 'Administration' },
];

// Get current date info
const today = new Date();
const getDateString = (daysFromNow: number): string => {
  const date = new Date(today);
  date.setDate(today.getDate() + daysFromNow);
  return date.toISOString().split('T')[0];
};

// Mock Schedule Events
export const initialScheduleEvents: ScheduleEvent[] = [
  {
    id: 'evt-1',
    title: 'Interview with Metro Hospital',
    date: getDateString(0),
    startTime: '10:00',
    endTime: '11:00',
    type: 'interview',
    description: 'Initial interview for Medical Assistant position',
    isOnline: true,
    meetingLink: 'https://meet.example.com/interview-123',
  },
  {
    id: 'evt-2',
    title: 'Session with Dr. Sarah Mitchell',
    date: getDateString(1),
    startTime: '14:00',
    endTime: '15:00',
    type: 'preceptor',
    preceptorId: 'prec-2',
    preceptorName: 'Dr. Sarah Mitchell',
    description: 'Surgical techniques review',
    isOnline: true,
  },
  {
    id: 'evt-3',
    title: 'Team Meeting',
    date: getDateString(2),
    startTime: '09:00',
    endTime: '10:00',
    type: 'meeting',
    description: 'Weekly team sync',
    isOnline: true,
    meetingLink: 'https://meet.example.com/team-weekly',
  },
  {
    id: 'evt-4',
    title: 'Interview with City Medical Center',
    date: getDateString(3),
    startTime: '15:00',
    endTime: '16:00',
    type: 'interview',
    description: 'Second round interview for RN position',
    isOnline: false,
  },
  {
    id: 'evt-5',
    title: 'Study Session',
    date: getDateString(0),
    startTime: '16:00',
    endTime: '18:00',
    type: 'personal',
    description: 'NCLEX preparation',
  },
  {
    id: 'evt-6',
    title: 'Session with Prof. Linda Martinez',
    date: getDateString(5),
    startTime: '11:00',
    endTime: '12:00',
    type: 'preceptor',
    preceptorId: 'prec-4',
    preceptorName: 'Prof. Linda Martinez',
    description: 'Patient care techniques',
    isOnline: true,
  },
];

// Payment methods
export interface PaymentMethod {
  id: string;
  type: 'card' | 'financing';
  name: string;
  details: string;
  icon: string;
}

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'pay-1',
    type: 'card',
    name: 'Paycove',
    details: '•••• •••• •••• 4242',
    icon: 'card',
  },
  {
    id: 'pay-2',
    type: 'financing',
    name: 'Affirm',
    details: 'Pay over time with 0% APR',
    icon: 'wallet',
  },
];

// Event type colors
export const eventTypeColors: Record<ScheduleEvent['type'], { bg: string; text: string; dot: string }> = {
  interview: { bg: '#EEF2FF', text: '#6366F1', dot: '#6366F1' },
  meeting: { bg: '#FEF3C7', text: '#D97706', dot: '#F59E0B' },
  preceptor: { bg: '#DCFCE7', text: '#16A34A', dot: '#22C55E' },
  personal: { bg: '#F3E8FF', text: '#9333EA', dot: '#A855F7' },
};

// Filter options
export const scheduleFilters = [
  { id: 'all', label: 'All' },
  { id: 'my-schedule', label: 'My Schedule' },
  { id: 'interview', label: 'Interviews' },
  { id: 'preceptor', label: 'Preceptor' },
];

// Helper functions
export const formatTime = (time24: string): string => {
  const [hours, minutes] = time24.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const hours12 = hours % 12 || 12;
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
};

export const formatTimeRange = (start: string, end: string): string => {
  return `${formatTime(start)} – ${formatTime(end)}`;
};

export const getMonthName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
};

export const getDaysInMonth = (year: number, month: number): number => {
  return new Date(year, month + 1, 0).getDate();
};

export const getFirstDayOfMonth = (year: number, month: number): number => {
  return new Date(year, month, 1).getDay();
};
