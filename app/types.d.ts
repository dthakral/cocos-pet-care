import { ReactNode } from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

export interface LayoutProps {
  children: ReactNode;
}

export interface Course {
  title: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  image: string;
} 