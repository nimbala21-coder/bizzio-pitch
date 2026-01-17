import React from 'react';

export interface SlideProps {
  isActive: boolean;
}

export interface SlideData {
  id: string;
  title: string;
  component: React.FC<SlideProps>;
}
