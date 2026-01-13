# **App Name**: PersonaShop

## Core Features:

- Onboarding Survey: A 3-question survey to determine the user's primary persona.
- Persona Assignment: Assign a persona (Minimalist Office, Nature/Outdoor, Urban Nightlife, Home Comfort, Sports) based on the survey results.
- Product Prioritization: Prioritize product images based on the assigned persona. Serve product images where Persona_ID matches the assigned persona.
- Dynamic Weight Adjustment: Increase the weight of a persona by 10% when the user likes a product associated with that persona using the 'like' feature.
- Image Display: Display product images in a Tinder/Instagram Story-like card structure with swipe mechanics (Right: Like, Left: Dislike/Skip).
- Pre-fetching: Pre-fetch the 2nd and 3rd images when the 1st image is on screen to ensure seamless loading.
- Product Overlay: Open a bottom sheet overlay on image click to display the product name, price, and an 'Add to Cart' button (dummy function).

## Style Guidelines:

- Primary color: Forest Green (#386641) to align with the outdoors and nature theme which are present in the provided personas and example. Provides a versatile base.
- Background color: Very light beige (#F5F5DC), a desaturated version of the primary color, creating a calm, nature-inspired backdrop.
- Accent color: Mustard yellow (#FFDB58), an analogous color to green, for interactive elements to add warmth and contrast.
- Body and headline font: 'PT Sans', a humanist sans-serif that offers both a modern feel and a touch of warmth, making it suitable for both headlines and body text.
- Use simple, clear icons that match the persona themes (e.g., leaf for Nature/Outdoor, building for Minimalist Office).
- Card-based layout with full-screen images to maximize visual impact and maintain a clean, user-friendly interface.
- Subtle animations for transitions between images and opening/closing the product overlay.