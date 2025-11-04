
import { Project, Experience } from '../types';

export const skills = [
  { name: 'JavaScript/TypeScript', level: 95 },
  { name: 'React & Next.js', level: 90 },
  { name: 'Node.js & Express', level: 85 },
  { name: 'UI/UX Design', level: 80 },
];

export const experienceData: Experience[] = [
  {
    role: ' Full Stack Developer',
    company: 'Code Alpha',
    period: '2022 - 2023',
    description: ' development of enterprise applications and implementing best practices for scalable architecture.'
  }
];

export const projectData: Project[] = [
  {
    title: 'E-Commerce Platform',
    description: 'A comprehensive online shopping solution with advanced features like real-time inventory, payment gateway integration, and admin dashboard.',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
    link: '#',
    category: 'Web'
  },
  {
    title: 'Task Management System',
    description: 'Collaborative project management tool with kanban boards, real-time updates, and team collaboration features.',
    tech: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind'],
    link: '#',
    category: 'Web'
  },
 
];