import type { StaticImageData } from 'next/image';
import mrinaliniImg from '@/app/interns/Images/Mrinalini Bondyopadhyay.jpeg';
import mythreyeeImg from '@/app/interns/Images/Murugeshan Mythreyee .jpg';
import shriramImg from '@/app/interns/Images/Shriram Singh.jpg';
import rehanaImg from '@/app/interns/Images/Hakeem Rehana .jpg';
import vishnuImg from '@/app/interns/Images/VishnuVardhan Japathi.jpg';
import sphoortyImg from '@/app/interns/Images/Sphoorty kamble .jpg';

export interface Intern {
  id: string;
  name: string;
  role: string;
  college: string;
  image: StaticImageData | string;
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
    image: mrinaliniImg,
    intake: 'Summer 2026',
    isBestPerformer: true,
  },
  {
    id: 'best-2',
    name: 'Murugeshan Mythreyee',
    role: 'Design Intern',
    college: 'Annamacharya Institute of Technology and Sciences',
    image: mythreyeeImg,
    intake: 'Summer 2026',
    isBestPerformer: true,
  },

  // ─── LIST OF INTERNS ──────────────────────────────────────
  {
    id: 'intern-1',
    name: 'Shriram Singh',
    role: 'Research Analyst',
    college: 'Indian Institute of Technology, Guwahati',
    image: shriramImg,
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-2',
    name: 'Hakeem Rehana',
    role: 'HR',
    college: 'Sri Venkateswara College of Engineering',
    image: rehanaImg,
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-3',
    name: 'Japathi Vishnuvardhan',
    role: 'Design Intern',
    college: 'ACE Engineering College',
    image: vishnuImg,
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
  {
    id: 'intern-4',
    name: 'Sphoorty Kamble',
    role: 'Design Intern',
    college: 'ACE Engineering College',
    image: sphoortyImg,
    intake: 'Summer 2026',
    isBestPerformer: false,
  },
];
