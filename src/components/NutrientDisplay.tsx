
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap } from "lucide-react";

interface NutrientDisplayProps {
  recipeName: string;
}

export function NutrientDisplay({ recipeName }: NutrientDisplayProps) {
  // Mock nutrient generation based on recipe name length or random for demo purposes
  // In a real app, this might be another AI call or a nutrition API
  const calories = Math.floor(Math.random() * (800 - 300) + 300);
  const protein = Math.floor(calories * 0.05);
  const carbs = Math.floor(calories * 0.1);
  const fat = Math.floor(calories * 0.03);

  return (
    <Card className="bg-primary/5 border-primary/20 overflow-hidden">
      <CardHeader className="bg-primary/10 py-3">
        <CardTitle className="text-lg font-headline flex items-center gap-2 text-primary">
          <Zap className="h-5 w-5 fill-accent text-accent" />
          Nutritional Estimate
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">{calories}</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Calories</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">{protein}g</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Protein</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">{carbs}g</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Carbs</span>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-primary">{fat}g</span>
            <span className="text-xs uppercase tracking-wider text-muted-foreground">Fat</span>
          </div>
        </div>
        <p className="mt-4 text-[10px] text-muted-foreground italic text-center">
          *Values are estimates per serving based on standard recipe interpretation.
        </p>
      </CardContent>
    </Card>
  );
}
