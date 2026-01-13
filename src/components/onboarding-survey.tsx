"use client";

import React, { useState } from 'react';
import { surveyQuestions } from '@/lib/data';
import { usePersona } from '@/context/persona-context';
import type { PersonaId } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';

export default function OnboardingSurvey() {
  const { completeSurvey } = usePersona();
  const [answers, setAnswers] = useState<Record<string, PersonaId | null>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleAnswerChange = (questionId: string, personaId: PersonaId) => {
    setAnswers(prev => ({ ...prev, [questionId]: personaId }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < surveyQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    const counts: Record<string, number> = {};
    Object.values(answers).forEach(personaId => {
      if (personaId) {
        counts[personaId] = (counts[personaId] || 0) + 1;
      }
    });

    const primaryPersona = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b) as PersonaId;
    completeSurvey(primaryPersona);
  };

  const currentQuestion = surveyQuestions[currentQuestionIndex];
  const isCurrentQuestionAnswered = !!answers[currentQuestion.id];

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-center">Discover Your Style</CardTitle>
          <CardDescription className="text-center">Answer a few questions to personalize your shopping experience.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="font-semibold text-lg text-center">{currentQuestion.question}</p>
            <RadioGroup
              value={answers[currentQuestion.id] ?? ''}
              onValueChange={(value) => handleAnswerChange(currentQuestion.id, value as PersonaId)}
              className="space-y-2"
            >
              {currentQuestion.answers.map((answer, index) => (
                <div key={index} className="flex items-center space-x-2">
                   <RadioGroupItem value={answer.personaId} id={`${currentQuestion.id}-${index}`} />
                  <Label htmlFor={`${currentQuestion.id}-${index}`} className="flex-1 p-3 rounded-md border hover:bg-muted/50 cursor-pointer transition-colors has-[[data-state=checked]]:bg-accent has-[[data-state=checked]]:text-accent-foreground">
                    {answer.text}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <div className="flex justify-between items-center mt-6">
            <span className="text-sm text-muted-foreground">
              {currentQuestionIndex + 1} / {surveyQuestions.length}
            </span>
            <Button onClick={handleNext} disabled={!isCurrentQuestionAnswered}>
              {currentQuestionIndex < surveyQuestions.length - 1 ? 'Next' : 'Finish'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
