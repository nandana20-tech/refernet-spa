import { StudentProfile, AlumniProfile, Match, MatchReason } from './types';

/**
 * ReferNet Matching Algorithm
 * Transparent, rule-based scoring system
 */

export function computeMatchScore(
  student: StudentProfile,
  alumnus: AlumniProfile
): { score: number; reasons: MatchReason[] } {
  const reasons: MatchReason[] = [];
  let totalScore = 0;

  // 1. Target company match (+40 points)
  if (student.targetCompany.toLowerCase() === alumnus.company.toLowerCase()) {
    totalScore += 40;
    reasons.push({ label: 'Target company match', points: 40 });
  }

  // 2. Branch match (+30 points)
  if (student.branch.toLowerCase() === alumnus.branch.toLowerCase()) {
    totalScore += 30;
    reasons.push({ label: 'Same branch', points: 30 });
  }

  // 3. Interest overlap (+10 per shared tag)
  const sharedInterests = student.interests.filter((interest) =>
    alumnus.expertise.some((exp) => exp.toLowerCase() === interest.toLowerCase())
  );
  if (sharedInterests.length > 0) {
    const interestPoints = sharedInterests.length * 10;
    totalScore += interestPoints;
    reasons.push({
      label: `${sharedInterests.length} shared interest${sharedInterests.length > 1 ? 's' : ''}`,
      points: interestPoints,
    });
  }

  // 4. Resume skill overlap (+5 per shared skill)
  const sharedSkills = student.skills.filter((skill) =>
    alumnus.expertise.some((exp) => exp.toLowerCase() === skill.toLowerCase())
  );
  if (sharedSkills.length > 0) {
    const skillPoints = sharedSkills.length * 5;
    totalScore += skillPoints;
    reasons.push({
      label: `${sharedSkills.length} shared skill${sharedSkills.length > 1 ? 's' : ''}`,
      points: skillPoints,
    });
  }

  // 5. Availability bonus (+5-10 points)
  if (alumnus.openToReferring) {
    totalScore += 10;
    reasons.push({ label: 'Open to referring', points: 10 });
  }

  // Cap at 100
  const finalScore = Math.min(totalScore, 100);

  return {
    score: finalScore,
    reasons: reasons.sort((a, b) => b.points - a.points),
  };
}

export function findMatches(
  student: StudentProfile,
  alumni: AlumniProfile[]
): Match[] {
  const matches: Match[] = [];

  for (const alumnus of alumni) {
    // Only show alumni who are open to referring
    if (!alumnus.openToReferring) continue;

    const { score, reasons } = computeMatchScore(student, alumnus);

    // Filter out zero-score matches to keep results focused
    if (score > 0) {
      matches.push({
        alumnus,
        score,
        reasons,
      });
    }
  }

  // Sort by score descending
  return matches.sort((a, b) => b.score - a.score);
}

// Seed data generator
export function generateSeedAlumni(): AlumniProfile[] {
  const alumni: AlumniProfile[] = [
    {
      id: 'alum-001',
      name: 'Priya Sharma',
      company: 'Google',
      role: 'Software Engineer',
      branch: 'Computer Science',
      expertise: ['Web Development', 'Machine Learning', 'Python'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-002',
      name: 'Arjun Patel',
      company: 'Microsoft',
      role: 'Product Manager',
      branch: 'Computer Science',
      expertise: ['Product Management', 'Data Science', 'Cloud Computing'],
      openToReferring: true,
      yearsOfExperience: 4,
    },
    {
      id: 'alum-003',
      name: 'Neha Gupta',
      company: 'Amazon',
      role: 'Data Scientist',
      branch: 'Electronics & Communication',
      expertise: ['Data Science', 'Machine Learning', 'Python', 'SQL'],
      openToReferring: true,
      yearsOfExperience: 2,
    },
    {
      id: 'alum-004',
      name: 'Rohan Singh',
      company: 'Google',
      role: 'Backend Engineer',
      branch: 'Information Technology',
      expertise: ['Web Development', 'Cloud Computing', 'DevOps'],
      openToReferring: true,
      yearsOfExperience: 5,
    },
    {
      id: 'alum-005',
      name: 'Anjali Verma',
      company: 'Meta',
      role: 'Frontend Engineer',
      branch: 'Computer Science',
      expertise: ['Web Development', 'Mobile Development', 'Design'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-006',
      name: 'Vikram Reddy',
      company: 'Goldman Sachs',
      role: 'Analyst',
      branch: 'Mechanical Engineering',
      expertise: ['Finance', 'Data Science', 'Consulting'],
      openToReferring: true,
      yearsOfExperience: 2,
    },
    {
      id: 'alum-007',
      name: 'Divya Nair',
      company: 'McKinsey',
      role: 'Associate',
      branch: 'Civil Engineering',
      expertise: ['Consulting', 'Product Management', 'Finance'],
      openToReferring: true,
      yearsOfExperience: 1,
    },
    {
      id: 'alum-008',
      name: 'Karan Malhotra',
      company: 'Flipkart',
      role: 'Senior Software Engineer',
      branch: 'Computer Science',
      expertise: ['Web Development', 'DevOps', 'Cloud Computing'],
      openToReferring: true,
      yearsOfExperience: 6,
    },
    {
      id: 'alum-009',
      name: 'Sneha Desai',
      company: 'Swiggy',
      role: 'Product Manager',
      branch: 'Information Technology',
      expertise: ['Product Management', 'Data Science', 'Startups'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-010',
      name: 'Aditya Kumar',
      company: 'Stripe',
      role: 'Software Engineer',
      branch: 'Computer Science',
      expertise: ['Web Development', 'Finance', 'Machine Learning'],
      openToReferring: true,
      yearsOfExperience: 4,
    },
    {
      id: 'alum-011',
      name: 'Pooja Iyer',
      company: 'Atlassian',
      role: 'DevOps Engineer',
      branch: 'Electronics & Communication',
      expertise: ['DevOps', 'Cloud Computing', 'Cybersecurity'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-012',
      name: 'Sameer Kapoor',
      company: 'Apple',
      role: 'Hardware Engineer',
      branch: 'Electrical Engineering',
      expertise: ['Cybersecurity', 'Cloud Computing', 'Design'],
      openToReferring: true,
      yearsOfExperience: 5,
    },
    {
      id: 'alum-013',
      name: 'Ritu Bansal',
      company: 'Google',
      role: 'UX Designer',
      branch: 'Computer Science',
      expertise: ['Design', 'Web Development', 'Product Management'],
      openToReferring: true,
      yearsOfExperience: 2,
    },
    {
      id: 'alum-014',
      name: 'Nikhil Joshi',
      company: 'Amazon',
      role: 'Solutions Architect',
      branch: 'Information Technology',
      expertise: ['Cloud Computing', 'DevOps', 'Consulting'],
      openToReferring: true,
      yearsOfExperience: 6,
    },
    {
      id: 'alum-015',
      name: 'Zara Khan',
      company: 'Microsoft',
      role: 'Security Engineer',
      branch: 'Computer Science',
      expertise: ['Cybersecurity', 'Cloud Computing', 'DevOps'],
      openToReferring: true,
      yearsOfExperience: 4,
    },
    {
      id: 'alum-016',
      name: 'Harsh Patel',
      company: 'Zomato',
      role: 'Backend Engineer',
      branch: 'Computer Science',
      expertise: ['Web Development', 'Startups', 'Data Science'],
      openToReferring: true,
      yearsOfExperience: 2,
    },
    {
      id: 'alum-017',
      name: 'Meera Sinha',
      company: 'Figma',
      role: 'Design Engineer',
      branch: 'Electronics & Communication',
      expertise: ['Design', 'Web Development', 'Product Management'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-018',
      name: 'Aryan Saxena',
      company: 'Morgan Stanley',
      role: 'Quantitative Analyst',
      branch: 'Electrical Engineering',
      expertise: ['Finance', 'Data Science', 'Machine Learning'],
      openToReferring: true,
      yearsOfExperience: 2,
    },
    {
      id: 'alum-019',
      name: 'Sanya Chopra',
      company: 'Google',
      role: 'ML Engineer',
      branch: 'Computer Science',
      expertise: ['Machine Learning', 'Data Science', 'Python'],
      openToReferring: true,
      yearsOfExperience: 3,
    },
    {
      id: 'alum-020',
      name: 'Rajeev Nambiar',
      company: 'Notion',
      role: 'Full Stack Engineer',
      branch: 'Information Technology',
      expertise: ['Web Development', 'Mobile Development', 'Startups'],
      openToReferring: true,
      yearsOfExperience: 4,
    },
  ];

  return alumni;
}
