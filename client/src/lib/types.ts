// ReferNet Type Definitions

export interface StudentProfile {
  id: string;
  name: string;
  branch: string;
  targetCompany: string;
  targetRole: string;
  interests: string[];
  skills: string[];
  resumeFile?: File;
  completionPercentage: number;
}

export interface AlumniProfile {
  id: string;
  name: string;
  company: string;
  role: string;
  branch: string;
  expertise: string[];
  openToReferring: boolean;
  yearsOfExperience: number;
}

export interface Match {
  alumnus: AlumniProfile;
  score: number;
  reasons: MatchReason[];
}

export interface MatchReason {
  label: string;
  points: number;
}

export interface ReferralRequest {
  id: string;
  studentName: string;
  studentId: string;
  alumniIds: string[];
  timestamp: Date;
  status: 'pending' | 'accepted' | 'rejected';
}

export interface AppState {
  userType: 'student' | 'alumni' | null;
  studentProfile: StudentProfile | null;
  alumniProfile: AlumniProfile | null;
  matches: Match[];
  referralRequests: ReferralRequest[];
  selectedAlumniIds: Set<string>;
}

// Seed data constants
export const BRANCHES = [
  'Computer Science',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Information Technology',
  'Biotechnology',
];

export const COMPANIES = [
  'Google',
  'Microsoft',
  'Amazon',
  'Apple',
  'Meta',
  'Goldman Sachs',
  'Morgan Stanley',
  'McKinsey',
  'Flipkart',
  'Swiggy',
  'Zomato',
  'Atlassian',
  'Stripe',
  'Figma',
  'Notion',
];

export const INTERESTS = [
  'Web Development',
  'Mobile Development',
  'Data Science',
  'Machine Learning',
  'Cloud Computing',
  'DevOps',
  'Cybersecurity',
  'Product Management',
  'Design',
  'Finance',
  'Consulting',
  'Startups',
];
