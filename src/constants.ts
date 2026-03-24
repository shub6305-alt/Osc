import { Project, Service, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Metropolitan Bridge Expansion',
    category: 'Infrastructure',
    status: 'Completed',
    beforeImage: 'https://picsum.photos/seed/bridge-before/800/600',
    afterImage: 'https://picsum.photos/seed/bridge-after/800/600',
    description: 'Structural reinforcement and lane expansion for the city\'s primary arterial bridge.'
  },
  {
    id: '2',
    title: 'Onyx Industrial Complex',
    category: 'Industrial',
    status: 'Underway',
    beforeImage: 'https://picsum.photos/seed/factory-before/800/600',
    afterImage: 'https://picsum.photos/seed/factory-after/800/600',
    description: 'State-of-the-art manufacturing facility with BIM-integrated structural design.'
  },
  {
    id: '3',
    title: 'Riverfront Civil Works',
    category: 'Civil',
    status: 'Completed',
    beforeImage: 'https://picsum.photos/seed/river-before/800/600',
    afterImage: 'https://picsum.photos/seed/river-after/800/600',
    description: 'Flood defense systems and urban landscape engineering.'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Civil Engineering',
    description: 'Precision-engineered solutions for urban development and structural integrity.',
    icon: 'HardHat',
    features: ['Structural Analysis', 'Land Development', 'Seismic Retrofitting']
  },
  {
    title: 'Industrial Construction',
    description: 'Heavy-duty construction for manufacturing, energy, and logistics sectors.',
    icon: 'Factory',
    features: ['Turnkey Facilities', 'Process Engineering', 'Heavy Equipment Foundations']
  },
  {
    title: 'Infrastructure',
    description: 'Building the backbone of modern society with roads, bridges, and utilities.',
    icon: 'Route',
    features: ['Bridge Engineering', 'Highway Systems', 'Water Treatment Plants']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Robert Chen',
    role: 'Director of Infrastructure',
    company: 'City Transit Authority',
    content: 'Onyx Strong delivered our bridge project 3 weeks ahead of schedule without compromising on a single safety protocol. Their engineering precision is unmatched.',
    avatar: 'https://i.pravatar.cc/150?u=robert'
  },
  {
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'Global Logistics Hub',
    content: 'The industrial facility Onyx built for us is a masterpiece of modern engineering. Their BIM integration allowed us to visualize every detail before a single brick was laid.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  }
];
