// Recruiter and company information dummy data

export interface Recruiter {
  id: string;
  name: string;
  role: string;
  email: string;
  profileImage: string;
  bio: string;
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  website: string;
  description: string;
  industry: string;
  size: string;
}

export interface JobPosition {
  id: string;
  title: string;
  department: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  location: string;
  remote: boolean;
  salary?: string;
  description: string;
}

export interface InterviewDetails {
  id: string;
  companyId: string;
  recruiterId: string;
  jobId: string;
  interviewType: 'technical' | 'behavioral' | 'cultural' | 'final';
  round: number;
  totalRounds: number;
  duration: number; // in minutes
  description: string;
}

// Sample companies
export const companies: Company[] = [
  {
    id: 'tech-innovate',
    name: 'TechInnovate Solutions',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop&crop=center',
    website: 'https://techinnovate.com',
    description: 'Leading software development company specializing in AI and machine learning solutions.',
    industry: 'Technology',
    size: '500-1000 employees'
  },
  {
    id: 'startup-hub',
    name: 'StartupHub Inc',
    logo: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop&crop=center',
    website: 'https://startuphub.io',
    description: 'Fast-growing startup creating innovative mobile applications.',
    industry: 'Mobile Technology',
    size: '50-100 employees'
  }
];

// Sample recruiters
export const recruiters: Recruiter[] = [
  {
    id: 'sarah-chen',
    name: 'Sarah Chen',
    role: 'Senior Technical Recruiter',
    email: 'sarah.chen@techinnovate.com',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b19c?w=150&h=150&fit=crop&crop=face',
    bio: 'Passionate about connecting talented developers with innovative companies. 5+ years in tech recruiting.'
  },
  {
    id: 'alex-rodriguez',
    name: 'Alex Rodriguez',
    role: 'Talent Acquisition Manager',
    email: 'alex@startuphub.io',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    bio: 'Building amazing teams at fast-growing startups. Former software engineer turned recruiter.'
  }
];

// Sample job positions
export const jobPositions: JobPosition[] = [
  {
    id: 'frontend-dev-001',
    title: 'Senior Frontend Developer',
    department: 'Engineering',
    type: 'Full-time',
    location: 'San Francisco, CA',
    remote: true,
    salary: '$120,000 - $160,000',
    description: 'Join our team to build beautiful, responsive web applications using React, TypeScript, and modern tools.'
  },
  {
    id: 'fullstack-dev-002',
    title: 'Full Stack Developer',
    department: 'Product Engineering',
    type: 'Full-time',
    location: 'Remote',
    remote: true,
    salary: '$100,000 - $140,000',
    description: 'Work on both frontend and backend systems, building scalable applications from the ground up.'
  }
];

// Sample interview details
export const interviewDetails: InterviewDetails[] = [
  {
    id: 'interview-001',
    companyId: 'tech-innovate',
    recruiterId: 'sarah-chen',
    jobId: 'frontend-dev-001',
    interviewType: 'technical',
    round: 1,
    totalRounds: 3,
    duration: 60,
    description: 'Technical discussion about your experience with React, state management, and frontend best practices.'
  },
  {
    id: 'interview-002',
    companyId: 'startup-hub',
    recruiterId: 'alex-rodriguez',
    jobId: 'fullstack-dev-002',
    interviewType: 'behavioral',
    round: 1,
    totalRounds: 2,
    duration: 45,
    description: 'Get to know you session - discuss your background, motivations, and cultural fit.'
  }
];

// Current active interview (default selection)
export const currentInterview: InterviewDetails = interviewDetails[0];
export const currentCompany: Company = companies.find(c => c.id === currentInterview.companyId)!;
export const currentRecruiter: Recruiter = recruiters.find(r => r.id === currentInterview.recruiterId)!;
export const currentJob: JobPosition = jobPositions.find(j => j.id === currentInterview.jobId)!;

// Interview modes
export interface InterviewMode {
  id: string;
  name: string;
  icon: string;
  description: string;
  instructions: string;
  requirements?: string[];
}

export const interviewModes: InterviewMode[] = [
  {
    id: 'video',
    name: 'Video Call',
    icon: '🎥',
    description: 'Face-to-face video interview',
    instructions: 'We\'ll send you a Google Meet link 15 minutes before the scheduled time.',
    requirements: [
      'Stable internet connection',
      'Camera and microphone',
      'Quiet environment',
      'Good lighting'
    ]
  },
  {
    id: 'phone',
    name: 'Phone Call',
    icon: '📞',
    description: 'Traditional phone interview',
    instructions: 'Our recruiter will call you at the scheduled time on your provided number.',
    requirements: [
      'Reliable phone service',
      'Quiet environment',
      'Phone fully charged'
    ]
  },
  {
    id: 'in-person',
    name: 'In-Person',
    icon: '🏢',
    description: 'Meet at our office',
    instructions: 'Visit our office for a face-to-face interview. Address will be shared via email.',
    requirements: [
      'Valid ID for building access',
      'Resume copies',
      'Professional attire',
      'Arrive 10 minutes early'
    ]
  }
];