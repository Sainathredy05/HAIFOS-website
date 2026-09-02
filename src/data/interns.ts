export interface Intern {
  id: string;
  name: string;
  role: string;
  college: string;
  image: string;
  intake: string;
  isBestPerformer?: boolean;
}

export const internsData: Intern[] = [
  // ─── BEST INTERNS ──────────────────────────────────────────
  {
    id: 'best-1',
    name: 'Mrinalini Bondyopadhyay',
    role: 'Data Analyst',
    college: 'Indian Institute of Technology, Hyderabad',
    image: '/interns/mrinalini-bondyopadhyay.jpeg',
    intake: 'Summer 2026',
    isBestPerformer: true,
  },
  {
    id: 'best-2',
    name: 'Murugeshan Mythreyee',
    role: 'Design Intern',
    college: 'Annamacharya Institute of Technology and Sciences',
    image: '/interns/murugeshan-mythreyee.jpg',
    intake: 'Summer 2026',
    isBestPerformer: true,
  },

  // ─── LIST OF INTERNS ──────────────────────────────────────
  {
    id: 'intern-1',
    name: 'Shriram Singh',
    role: 'Research Analyst',
    college: 'Indian Institute of Technology, Guwahati',
    image: '/interns/shriram-singh.jpg',
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-2',
    name: 'Hakeem Rehana',
    role: 'HR',
    college: 'Sri Venkateswara College of Engineering',
    image: '/interns/hakeem-rehana.jpg',
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-3',
    name: 'Japathi Vishnuvardhan',
    role: 'Design Intern',
    college: 'JNTU Hyderabad',
    image: '/interns/vishnuvardhan-japathi.jpg',
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-4',
    name: 'Sphoorty Kamble',
    role: 'Design Intern',
    college: 'ACE Engineering College',
    image: '/interns/sphoorty-kamble.jpg',
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
];
