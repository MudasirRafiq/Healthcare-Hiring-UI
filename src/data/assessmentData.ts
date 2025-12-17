// Career Assessment Questions and Scoring Logic

export interface AnswerOption {
  id: string;
  text: string;
  categories: string[]; // Categories this answer maps to
}

export interface Question {
  id: number;
  text: string;
  options: AnswerOption[];
}

// Categories for scoring
export type Category = 
  | 'people-focused'
  | 'technical'
  | 'procedural'
  | 'analytical'
  | 'hands-on'
  | 'leadership'
  | 'creative'
  | 'detail-oriented';

// 8 Assessment Questions
export const assessmentQuestions: Question[] = [
  {
    id: 1,
    text: "What type of activities do you enjoy most in your daily work?",
    options: [
      { id: "1a", text: "Helping and caring for others directly", categories: ["people-focused", "hands-on"] },
      { id: "1b", text: "Analyzing data and solving complex problems", categories: ["analytical", "technical"] },
      { id: "1c", text: "Following precise procedures and protocols", categories: ["procedural", "detail-oriented"] },
      { id: "1d", text: "Leading teams and making strategic decisions", categories: ["leadership", "people-focused"] },
    ],
  },
  {
    id: 2,
    text: "When working with others, what role do you naturally take?",
    options: [
      { id: "2a", text: "The supportive caregiver who listens and helps", categories: ["people-focused", "hands-on"] },
      { id: "2b", text: "The problem-solver who finds solutions", categories: ["analytical", "technical"] },
      { id: "2c", text: "The organizer who keeps things running smoothly", categories: ["procedural", "detail-oriented"] },
      { id: "2d", text: "The leader who guides and motivates the team", categories: ["leadership", "creative"] },
    ],
  },
  {
    id: 3,
    text: "Which subjects or topics interest you the most?",
    options: [
      { id: "3a", text: "Human anatomy and patient care", categories: ["people-focused", "hands-on"] },
      { id: "3b", text: "Medical technology and diagnostics", categories: ["technical", "analytical"] },
      { id: "3c", text: "Healthcare administration and compliance", categories: ["procedural", "leadership"] },
      { id: "3d", text: "Research and medical innovation", categories: ["analytical", "creative"] },
    ],
  },
  {
    id: 4,
    text: "When do you feel most accomplished at work?",
    options: [
      { id: "4a", text: "When I make a positive impact on someone's health", categories: ["people-focused", "hands-on"] },
      { id: "4b", text: "When I solve a difficult technical challenge", categories: ["technical", "analytical"] },
      { id: "4c", text: "When I complete tasks accurately and on time", categories: ["procedural", "detail-oriented"] },
      { id: "4d", text: "When I help improve systems or processes", categories: ["leadership", "creative"] },
    ],
  },
  {
    id: 5,
    text: "What work environment do you thrive in?",
    options: [
      { id: "5a", text: "Direct patient interaction in clinical settings", categories: ["people-focused", "hands-on"] },
      { id: "5b", text: "Laboratory or diagnostic facilities", categories: ["technical", "analytical"] },
      { id: "5c", text: "Office-based healthcare administration", categories: ["procedural", "detail-oriented"] },
      { id: "5d", text: "Dynamic environments with varied responsibilities", categories: ["leadership", "creative"] },
    ],
  },
  {
    id: 6,
    text: "How do you prefer to learn new skills?",
    options: [
      { id: "6a", text: "Hands-on practice with real patients", categories: ["hands-on", "people-focused"] },
      { id: "6b", text: "Technical training and certification programs", categories: ["technical", "procedural"] },
      { id: "6c", text: "Structured courses with clear guidelines", categories: ["procedural", "detail-oriented"] },
      { id: "6d", text: "Self-directed learning and experimentation", categories: ["analytical", "creative"] },
    ],
  },
  {
    id: 7,
    text: "What motivates you most in your career?",
    options: [
      { id: "7a", text: "Making a difference in patients' lives", categories: ["people-focused", "hands-on"] },
      { id: "7b", text: "Mastering specialized technical skills", categories: ["technical", "analytical"] },
      { id: "7c", text: "Job stability and clear career progression", categories: ["procedural", "detail-oriented"] },
      { id: "7d", text: "Opportunities for growth and leadership", categories: ["leadership", "creative"] },
    ],
  },
  {
    id: 8,
    text: "How do you handle stressful situations?",
    options: [
      { id: "8a", text: "I stay calm and focus on helping others", categories: ["people-focused", "hands-on"] },
      { id: "8b", text: "I analyze the problem methodically", categories: ["analytical", "technical"] },
      { id: "8c", text: "I follow established protocols step by step", categories: ["procedural", "detail-oriented"] },
      { id: "8d", text: "I take charge and coordinate the response", categories: ["leadership", "people-focused"] },
    ],
  },
];

// Career Result Templates
export interface CareerResult {
  id: string;
  primaryCategories: string[];
  title: string;
  description: string;
  strengths: string[];
  priorities: string[];
  recommendedRole: {
    title: string;
    description: string;
    salary: string;
    certification: string;
    demandLevel: string;
  };
}

export const careerResults: CareerResult[] = [
  {
    id: "nursing",
    primaryCategories: ["people-focused", "hands-on"],
    title: "Patient Care Professional",
    description: "You have a natural talent for connecting with people and providing compassionate care.",
    strengths: [
      "Strong interpersonal and communication skills",
      "Natural empathy and emotional intelligence",
      "Ability to stay calm under pressure",
    ],
    priorities: [
      "Making a meaningful impact on patients' lives",
      "Building trust and rapport with those you help",
      "Continuous learning in patient care techniques",
    ],
    recommendedRole: {
      title: "Registered Nurse (RN)",
      description: "Provide direct patient care, administer medications, and coordinate with healthcare teams.",
      salary: "$65,000 - $95,000/year",
      certification: "RN License Required",
      demandLevel: "Very High",
    },
  },
  {
    id: "technician",
    primaryCategories: ["technical", "analytical"],
    title: "Medical Technology Specialist",
    description: "You excel at technical problem-solving and working with advanced medical equipment.",
    strengths: [
      "Strong analytical and technical aptitude",
      "Attention to detail and precision",
      "Ability to troubleshoot complex systems",
    ],
    priorities: [
      "Mastering cutting-edge medical technology",
      "Ensuring accurate diagnostic results",
      "Contributing to medical innovation",
    ],
    recommendedRole: {
      title: "Phlebotomy Technician",
      description: "Collect blood samples, prepare specimens for analysis, and ensure patient comfort.",
      salary: "$35,000 - $48,000/year",
      certification: "CPT Certification",
      demandLevel: "High",
    },
  },
  {
    id: "administrative",
    primaryCategories: ["procedural", "detail-oriented"],
    title: "Healthcare Operations Expert",
    description: "You thrive in organized environments and excel at maintaining efficient systems.",
    strengths: [
      "Exceptional organizational skills",
      "Strong attention to compliance and accuracy",
      "Reliable and consistent performance",
    ],
    priorities: [
      "Maintaining smooth healthcare operations",
      "Ensuring regulatory compliance",
      "Supporting clinical staff efficiently",
    ],
    recommendedRole: {
      title: "Medical Records Technician",
      description: "Manage patient health records, ensure data accuracy, and maintain confidentiality.",
      salary: "$40,000 - $55,000/year",
      certification: "RHIT Certification",
      demandLevel: "Steady",
    },
  },
  {
    id: "leadership",
    primaryCategories: ["leadership", "creative"],
    title: "Healthcare Leader & Innovator",
    description: "You have natural leadership abilities and a vision for improving healthcare systems.",
    strengths: [
      "Strong decision-making and strategic thinking",
      "Ability to inspire and motivate teams",
      "Creative problem-solving approach",
    ],
    priorities: [
      "Driving positive change in healthcare",
      "Developing and mentoring team members",
      "Improving patient outcomes through innovation",
    ],
    recommendedRole: {
      title: "Healthcare Administrator",
      description: "Manage healthcare facilities, coordinate departments, and implement strategic initiatives.",
      salary: "$85,000 - $120,000/year",
      certification: "MHA/MBA Preferred",
      demandLevel: "Growing",
    },
  },
];

// Calculate assessment result based on answers
export function calculateResult(answers: Record<number, string>): CareerResult {
  const categoryScores: Record<string, number> = {};

  // Count category occurrences from all answers
  Object.values(answers).forEach((answerId) => {
    // Find the answer in all questions
    for (const question of assessmentQuestions) {
      const option = question.options.find((o) => o.id === answerId);
      if (option) {
        option.categories.forEach((category) => {
          categoryScores[category] = (categoryScores[category] || 0) + 1;
        });
        break;
      }
    }
  });

  // Find top 2 categories
  const sortedCategories = Object.entries(categoryScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 2)
    .map(([category]) => category);

  // Find best matching career result
  let bestMatch = careerResults[0];
  let bestScore = 0;

  for (const result of careerResults) {
    let score = 0;
    for (const category of sortedCategories) {
      if (result.primaryCategories.includes(category)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = result;
    }
  }

  return bestMatch;
}

