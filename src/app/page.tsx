"use client";

import { usePersona } from "@/context/persona-context";
import OnboardingSurvey from "@/components/onboarding-survey";
import ProductSwipeDeck from "@/components/product-swipe-deck";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const { isSurveyCompleted, loading } = usePersona();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background p-4">
        <Card className="w-full max-w-sm">
          <CardContent className="p-6">
            <div className="space-y-6">
              <Skeleton className="h-8 w-3/4" />
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
              <Skeleton className="h-10 w-24 mt-4" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <main className="min-h-dvh h-dvh overflow-hidden bg-background">
      {isSurveyCompleted ? <ProductSwipeDeck /> : <OnboardingSurvey />}
    </main>
  );
}
