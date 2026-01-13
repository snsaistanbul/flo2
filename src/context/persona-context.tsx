"use client";

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { products, personas } from '@/lib/data';
import type { Product, PersonaId } from '@/lib/types';

const INITIAL_WEIGHT = 1.0;
const PRIMARY_PERSONA_WEIGHT_BONUS = 5.0;
const LIKE_WEIGHT_INCREASE = 1.10; // 10% increase

type PersonaWeights = Record<PersonaId, number>;

interface PersonaContextType {
  isSurveyCompleted: boolean;
  persona: PersonaId | null;
  personaWeights: PersonaWeights;
  sortedProducts: Product[];
  loading: boolean;
  completeSurvey: (chosenPersona: PersonaId) => void;
  adjustWeightForLikedProduct: (personaId: PersonaId) => void;
}

const PersonaContext = createContext<PersonaContextType | undefined>(undefined);

export function PersonaProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [isSurveyCompleted, setIsSurveyCompleted] = useState(false);
  const [persona, setPersona] = useState<PersonaId | null>(null);
  const [personaWeights, setPersonaWeights] = useState<PersonaWeights>(() => {
    const initialWeights = {} as PersonaWeights;
    personas.forEach(p => initialWeights[p.id] = INITIAL_WEIGHT);
    return initialWeights;
  });

  useEffect(() => {
    try {
      const storedState = localStorage.getItem('personaState');
      if (storedState) {
        const { isSurveyCompleted, persona, personaWeights } = JSON.parse(storedState);
        setIsSurveyCompleted(isSurveyCompleted);
        setPersona(persona);
        setPersonaWeights(personaWeights);
      }
    } catch (error) {
      console.error("Failed to parse persona state from localStorage", error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveStateToLocalStorage = (newState: { isSurveyCompleted: boolean; persona: PersonaId | null; personaWeights: PersonaWeights }) => {
    try {
      localStorage.setItem('personaState', JSON.stringify(newState));
    } catch (error) {
      console.error("Failed to save persona state to localStorage", error);
    }
  };

  const completeSurvey = (chosenPersona: PersonaId) => {
    const newWeights = { ...personaWeights, [chosenPersona]: (personaWeights[chosenPersona] || INITIAL_WEIGHT) + PRIMARY_PERSONA_WEIGHT_BONUS };
    
    setIsSurveyCompleted(true);
    setPersona(chosenPersona);
    setPersonaWeights(newWeights);

    saveStateToLocalStorage({ isSurveyCompleted: true, persona: chosenPersona, personaWeights: newWeights });
  };
  
  const adjustWeightForLikedProduct = (personaId: PersonaId) => {
    const newWeights = {
      ...personaWeights,
      [personaId]: (personaWeights[personaId] || INITIAL_WEIGHT) * LIKE_WEIGHT_INCREASE,
    };
    setPersonaWeights(newWeights);
    saveStateToLocalStorage({ isSurveyCompleted, persona, personaWeights: newWeights });
  };
  
  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => {
        const weightA = personaWeights[a.personaId] || INITIAL_WEIGHT;
        const weightB = personaWeights[b.personaId] || INITIAL_WEIGHT;
        return weightB - weightA;
    });
  }, [personaWeights]);

  const value = {
    loading,
    isSurveyCompleted,
    persona,
    personaWeights,
    sortedProducts,
    completeSurvey,
    adjustWeightForLikedProduct,
  };

  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}

export function usePersona() {
  const context = useContext(PersonaContext);
  if (context === undefined) {
    throw new Error('usePersona must be used within a PersonaProvider');
  }
  return context;
}
