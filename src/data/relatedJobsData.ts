// Related Jobs Data - Maps career assessment results to job listings

export interface RelatedJob {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'PRN';
  postedDays: number;
  tags: string[];
  isUrgent?: boolean;
  isFeatured?: boolean;
}

// Jobs mapped by career result id
export const relatedJobsMap: Record<string, RelatedJob[]> = {
  // Nursing - Patient Care Professional
  nursing: [
    {
      id: 'rn-1',
      title: 'Registered Nurse - ICU',
      company: 'St. Mary\'s Hospital',
      location: 'New York, NY',
      salary: '$75,000 - $92,000/yr',
      type: 'Full-time',
      postedDays: 2,
      tags: ['Critical Care', 'Night Shift', 'Benefits'],
      isUrgent: true,
      isFeatured: true,
    },
    {
      id: 'rn-2',
      title: 'RN - Emergency Department',
      company: 'Metro Health Center',
      location: 'Los Angeles, CA',
      salary: '$80,000 - $98,000/yr',
      type: 'Full-time',
      postedDays: 3,
      tags: ['ER', 'Fast-Paced', 'Sign-on Bonus'],
      isUrgent: true,
    },
    {
      id: 'rn-3',
      title: 'Home Health Nurse',
      company: 'CarePlus Home Services',
      location: 'Chicago, IL',
      salary: '$65,000 - $78,000/yr',
      type: 'Full-time',
      postedDays: 5,
      tags: ['Flexible Hours', 'Compassionate Care'],
    },
    {
      id: 'rn-4',
      title: 'Pediatric Nurse',
      company: 'Children\'s Medical Center',
      location: 'Dallas, TX',
      salary: '$68,000 - $85,000/yr',
      type: 'Full-time',
      postedDays: 1,
      tags: ['Pediatrics', 'Day Shift', 'Great Team'],
      isFeatured: true,
    },
    {
      id: 'rn-5',
      title: 'Travel Nurse - Med/Surg',
      company: 'TravelNurse Pro',
      location: 'Multiple Locations',
      salary: '$2,200 - $2,800/week',
      type: 'Contract',
      postedDays: 4,
      tags: ['Travel', 'Housing Included', '13 Weeks'],
    },
  ],

  // Technician - Medical Technology Specialist
  technician: [
    {
      id: 'tech-1',
      title: 'Phlebotomy Technician',
      company: 'LabCorp Diagnostics',
      location: 'Houston, TX',
      salary: '$38,000 - $46,000/yr',
      type: 'Full-time',
      postedDays: 1,
      tags: ['Blood Draw', 'Patient Facing', 'Training'],
      isFeatured: true,
    },
    {
      id: 'tech-2',
      title: 'Medical Laboratory Technician',
      company: 'Quest Diagnostics',
      location: 'Phoenix, AZ',
      salary: '$45,000 - $55,000/yr',
      type: 'Full-time',
      postedDays: 3,
      tags: ['Lab Work', 'ASCP Certified', 'Growth'],
      isUrgent: true,
    },
    {
      id: 'tech-3',
      title: 'Radiology Technician',
      company: 'Regional Medical Center',
      location: 'Seattle, WA',
      salary: '$55,000 - $68,000/yr',
      type: 'Full-time',
      postedDays: 2,
      tags: ['X-Ray', 'CT Scan', 'Benefits'],
    },
    {
      id: 'tech-4',
      title: 'EKG Technician',
      company: 'CardioHealth Clinic',
      location: 'Miami, FL',
      salary: '$36,000 - $44,000/yr',
      type: 'Full-time',
      postedDays: 6,
      tags: ['Cardiology', 'Patient Care'],
    },
    {
      id: 'tech-5',
      title: 'Surgical Technologist',
      company: 'University Hospital',
      location: 'Boston, MA',
      salary: '$52,000 - $65,000/yr',
      type: 'Full-time',
      postedDays: 4,
      tags: ['OR Experience', 'Sterile Processing'],
      isFeatured: true,
    },
  ],

  // Administrative - Healthcare Operations Expert
  administrative: [
    {
      id: 'admin-1',
      title: 'Medical Records Technician',
      company: 'Health Information Systems',
      location: 'Atlanta, GA',
      salary: '$42,000 - $52,000/yr',
      type: 'Full-time',
      postedDays: 2,
      tags: ['RHIT', 'EHR Systems', 'Remote Option'],
      isFeatured: true,
    },
    {
      id: 'admin-2',
      title: 'Medical Billing Specialist',
      company: 'Revenue Cycle Solutions',
      location: 'Denver, CO',
      salary: '$40,000 - $50,000/yr',
      type: 'Full-time',
      postedDays: 3,
      tags: ['Coding', 'Insurance', 'Detail-Oriented'],
    },
    {
      id: 'admin-3',
      title: 'Healthcare Scheduler',
      company: 'Premier Medical Group',
      location: 'San Diego, CA',
      salary: '$35,000 - $42,000/yr',
      type: 'Full-time',
      postedDays: 1,
      tags: ['Front Desk', 'Multi-tasking', 'Patient Service'],
      isUrgent: true,
    },
    {
      id: 'admin-4',
      title: 'Medical Office Manager',
      company: 'Family Care Physicians',
      location: 'Portland, OR',
      salary: '$48,000 - $58,000/yr',
      type: 'Full-time',
      postedDays: 5,
      tags: ['Management', 'Operations', 'Leadership'],
    },
    {
      id: 'admin-5',
      title: 'Health Information Clerk',
      company: 'Community Hospital',
      location: 'Nashville, TN',
      salary: '$32,000 - $38,000/yr',
      type: 'Part-time',
      postedDays: 4,
      tags: ['Entry Level', 'Training Provided'],
    },
  ],

  // Leadership - Healthcare Leader & Innovator
  leadership: [
    {
      id: 'lead-1',
      title: 'Healthcare Administrator',
      company: 'Mercy Health System',
      location: 'Cincinnati, OH',
      salary: '$95,000 - $125,000/yr',
      type: 'Full-time',
      postedDays: 3,
      tags: ['Executive', 'Strategic Planning', 'MHA'],
      isFeatured: true,
    },
    {
      id: 'lead-2',
      title: 'Nursing Director',
      company: 'Valley Medical Center',
      location: 'San Francisco, CA',
      salary: '$110,000 - $140,000/yr',
      type: 'Full-time',
      postedDays: 2,
      tags: ['Leadership', 'Staff Management', 'BSN Required'],
      isUrgent: true,
    },
    {
      id: 'lead-3',
      title: 'Clinical Operations Manager',
      company: 'Integrated Health Partners',
      location: 'Philadelphia, PA',
      salary: '$85,000 - $105,000/yr',
      type: 'Full-time',
      postedDays: 4,
      tags: ['Operations', 'Quality Improvement'],
    },
    {
      id: 'lead-4',
      title: 'Practice Manager',
      company: 'Orthopedic Specialists',
      location: 'Austin, TX',
      salary: '$75,000 - $90,000/yr',
      type: 'Full-time',
      postedDays: 1,
      tags: ['Multi-Site', 'Revenue Growth', 'Team Building'],
      isFeatured: true,
    },
    {
      id: 'lead-5',
      title: 'Quality Assurance Director',
      company: 'National Health Network',
      location: 'Minneapolis, MN',
      salary: '$100,000 - $130,000/yr',
      type: 'Full-time',
      postedDays: 6,
      tags: ['Compliance', 'Accreditation', 'Process Improvement'],
    },
  ],
};

// Helper function to get related jobs by career result id
export function getRelatedJobs(careerResultId: string): RelatedJob[] {
  return relatedJobsMap[careerResultId] || relatedJobsMap['nursing'];
}

