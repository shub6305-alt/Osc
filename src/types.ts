export interface Project {
  id: string;
  title: string;
  category: 'Civil' | 'Industrial' | 'Infrastructure';
  status: 'Underway' | 'Completed';
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}
