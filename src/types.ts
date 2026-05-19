import { ReactNode } from 'react';

export interface SectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
}

export interface IndustryCardProps {
  name: string;
  icon: ReactNode;
}

export interface TestimonialProps {
  name: string;
  role: string;
  text: string;
  rating: number;
}
