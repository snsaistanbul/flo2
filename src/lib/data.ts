import { Briefcase, Dumbbell, Home, Leaf, Moon } from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';
import type { Persona, Product, SurveyQuestion } from './types';

export const personas: Persona[] = [
  { id: 'nature', name: 'Nature/Outdoor', icon: Leaf },
  { id: 'office', name: 'Minimalist Office', icon: Briefcase },
  { id: 'nightlife', name: 'Urban Nightlife', icon: Moon },
  { id: 'home', name: 'Home Comfort', icon: Home },
  { id: 'sports', name: 'Sports', icon: Dumbbell },
];

const getImageForProduct = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    throw new Error(`Image with id ${id} not found`);
  }
  return image;
};

export const products: Product[] = [
  { id: 'prod-1', name: 'Durable Hiking Boots', price: 199.99, image: getImageForProduct('prod-1'), personaId: 'nature' },
  { id: 'prod-2', name: 'All-Weather Backpack', price: 129.99, image: getImageForProduct('prod-2'), personaId: 'nature' },
  { id: 'prod-3', name: 'Ultralight Camping Tent', price: 349.99, image: getImageForProduct('prod-3'), personaId: 'nature' },
  { id: 'prod-4', name: 'Insulated Water Bottle', price: 39.99, image: getImageForProduct('prod-4'), personaId: 'nature' },
  { id: 'prod-5', name: 'Sleek Desk Lamp', price: 89.99, image: getImageForProduct('prod-5'), personaId: 'office' },
  { id: 'prod-6', name: 'Ergonomic Laptop Stand', price: 69.99, image: getImageForProduct('prod-6'), personaId: 'office' },
  { id: 'prod-7', name: 'Leather-Bound Notebook', price: 49.99, image: getImageForProduct('prod-7'), personaId: 'office' },
  { id: 'prod-8', name: 'Matte Black Fountain Pen', price: 79.99, image: getImageForProduct('prod-8'), personaId: 'office' },
  { id: 'prod-9', name: 'Designer Leather Jacket', price: 499.99, image: getImageForProduct('prod-9'), personaId: 'nightlife' },
  { id: 'prod-10', name: 'Craft Cocktail Set', price: 119.99, image: getImageForProduct('prod-10'), personaId: 'nightlife' },
  { id: 'prod-11', name: 'Wireless Neon Headphones', price: 249.99, image: getImageForProduct('prod-11'), personaId: 'nightlife' },
  { id: 'prod-12', name: 'Stylish Chelsea Boots', price: 229.99, image: getImageForProduct('prod-12'), personaId: 'nightlife' },
  { id: 'prod-13', name: 'Plush Cashmere Blanket', price: 179.99, image: getImageForProduct('prod-13'), personaId: 'home' },
  { id: 'prod-14', name: 'Aromatherapy Diffuser', price: 59.99, image: getImageForProduct('prod-14'), personaId: 'home' },
  { id: 'prod-15', name: 'Gourmet Coffee Press', price: 75.99, image: getImageForProduct('prod-15'), personaId: 'home' },
  { id: 'prod-16', name: 'Cozy Lounge Pants', price: 85.99, image: getImageForProduct('prod-16'), personaId: 'home' },
  { id: 'prod-17', name: 'High-Performance Runners', price: 159.99, image: getImageForProduct('prod-17'), personaId: 'sports' },
  { id: 'prod-18', name: 'Smart Fitness Tracker', price: 199.99, image: getImageForProduct('prod-18'), personaId: 'sports' },
  { id: 'prod-19', name: 'Adjustable Dumbbell Set', price: 399.99, image: getImageForProduct('prod-19'), personaId: 'sports' },
  { id: 'prod-20', name: 'Yoga Mat & Block Set', price: 99.99, image: getImageForProduct('prod-20'), personaId: 'sports' },
];

export const surveyQuestions: SurveyQuestion[] = [
    {
      id: 'q1',
      question: "What's your ideal weekend activity?",
      answers: [
        { text: 'Hiking a scenic trail', personaId: 'nature' },
        { text: 'Organizing my workspace', personaId: 'office' },
        { text: 'Exploring city nightlife', personaId: 'nightlife' },
        { text: 'Relaxing at home', personaId: 'home' },
        { text: 'A friendly sports match', personaId: 'sports' },
      ],
    },
    {
      id: 'q2',
      question: 'Choose a color palette:',
      answers: [
        { text: 'Earthy tones and greens', personaId: 'nature' },
        { text: 'Monochromatic and neutral', personaId: 'office' },
        { text: 'Dark, moody, with pops of neon', personaId: 'nightlife' },
        { text: 'Warm, soft, and inviting', personaId: 'home' },
        { text: 'Bold, vibrant, and energetic', personaId: 'sports' },
      ],
    },
    {
      id: 'q3',
      question: 'How do you prefer to unwind after a long day?',
      answers: [
        { text: 'A walk in a park', personaId: 'nature' },
        { text: 'Tidying up and planning for tomorrow', personaId: 'office' },
        { text: 'Going out for drinks or dinner', personaId: 'nightlife' },
        { text: 'Watching a movie on the couch', personaId: 'home' },
        { text: 'Hitting the gym or a fitness class', personaId: 'sports' },
      ],
    },
  ];
