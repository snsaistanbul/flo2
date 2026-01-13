import type { LucideProps } from 'lucide-react';
import type React from 'react';
import type { ImagePlaceholder } from './placeholder-images';

export type PersonaId = 'nature' | 'office' | 'nightlife' | 'home' | 'sports';

export type Persona = {
  id: PersonaId;
  name: string;
  icon: React.ComponentType<LucideProps>;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  image: ImagePlaceholder;
  personaId: PersonaId;
};

export type SurveyQuestion = {
  id: string;
  question: string;
  answers: {
    text: string;
    personaId: PersonaId;
  }[];
};
