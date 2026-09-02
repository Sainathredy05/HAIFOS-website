export interface Intern {
  id: string;
  name: string;
  college: string;
  image: string;
  role: string;
  isBestPerformer?: boolean;
  awardTitle?: string; // Optional distinction for Best Performers (e.g., 'Star Performer', 'Top Innovator')
}

export const internsData: Intern[] = [
  // ─── BEST PERFORMERS ──────────────────────────────────────
  {
    id: 'bp-1',
    name: 'K. Sai Charan',
    role: 'AI & Machine Learning Research Intern',
    college: 'IIT Hyderabad',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Star Performer of the Cohort',
  },
  {
    id: 'bp-2',
    name: 'P. Sneha Reddy',
    role: 'Full Stack Web Development Intern',
    college: 'SVCE Tirupati',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Excellence in Engineering',
  },
  {
    id: 'bp-3',
    name: 'M. Rahul Varma',
    role: 'Cybersecurity & IoT Security Intern',
    college: 'NIT Warangal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Outstanding Technical Lead',
  },
  {
    id: 'bp-4',
    name: 'Ananya Sharma',
    role: 'Rural Tech & Community Research Intern',
    college: 'JNTU Anantapur',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Community Impact Champion',
  },

  // ─── ALL INTERNS ──────────────────────────────────────────
  {
    id: 'int-1',
    name: 'K. Sai Charan',
    role: 'AI & Machine Learning Research Intern',
    college: 'IIT Hyderabad',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Star Performer of the Cohort',
  },
  {
    id: 'int-2',
    name: 'P. Sneha Reddy',
    role: 'Full Stack Web Development Intern',
    college: 'SVCE Tirupati',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Excellence in Engineering',
  },
  {
    id: 'int-3',
    name: 'M. Rahul Varma',
    role: 'Cybersecurity & IoT Security Intern',
    college: 'NIT Warangal',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Outstanding Technical Lead',
  },
  {
    id: 'int-4',
    name: 'Ananya Sharma',
    role: 'Rural Tech & Community Research Intern',
    college: 'JNTU Anantapur',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    isBestPerformer: true,
    awardTitle: 'Community Impact Champion',
  },
  {
    id: 'int-5',
    name: 'V. Dinesh Kumar',
    role: 'Frontend Engineering Intern',
    college: 'Andhra University',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-6',
    name: 'T. Bhavana',
    role: 'Data Science & Analytics Intern',
    college: 'IIIT Sri City',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-7',
    name: 'R. Akhil Teja',
    role: 'Embedded Systems & Hardware Intern',
    college: 'SV University College of Engineering',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-8',
    name: 'Divya Nair',
    role: 'Digital Literacy & Field Outreach Intern',
    college: 'SRM University',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-9',
    name: 'G. Karthik',
    role: 'Cloud & DevOps Intern',
    college: 'Vellore Institute of Technology (VIT)',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-10',
    name: 'S. Pooja',
    role: 'UI/UX Design Intern',
    college: 'Sathyabama University',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-11',
    name: 'N. Tarun',
    role: 'Vulnerability Assessment Intern',
    college: 'G. Pulla Reddy Engineering College, Kurnool',
    image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 'int-12',
    name: 'Meera Krishnan',
    role: 'Content & Digital Media Intern',
    college: 'Madras Christian College',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80',
  },
];
