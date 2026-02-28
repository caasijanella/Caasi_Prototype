
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Clock, ChefHat, ListChecks, Utensils, ShieldCheck } from "lucide-react";
import { NutrientDisplay } from "./NutrientDisplay";
import { Badge } from "@/components/ui/badge";

interface Recipe {
  recipeName: string;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
  dietarySuitability: string;
}

interface RecipeCardProps {
  recipe: Recipe;
  showNutrients: boolean;
  cuisine: string;
}

export function RecipeCard({ recipe, showNutrients, cuisine }: RecipeCardProps) {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <Card className="border-none shadow-xl bg-card overflow-hidden">
        <CardHeader className="space-y-4 pb-8 border-b bg-primary/5">
          <div className="flex flex-wrap gap-2 justify-between items-start">
            <div className="flex gap-2">
              <Badge variant="secondary" className="px-3 py-1 font-medium bg-accent/20 text-primary border-accent/30">
                {cuisine} Cuisine
              </Badge>
              <Badge variant="outline" className="px-3 py-1 font-medium border-primary/20 text-primary flex gap-1 items-center bg-white/50">
                <ShieldCheck className="h-3 w-3" />
                Verified for You
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground text-sm bg-white/50 px-3 py-1 rounded-full border border-primary/5">
              <Clock className="h-4 w-4" />
              <span>{recipe.prepTime}</span>
            </div>
          </div>
          <CardTitle className="text-4xl md:text-5xl font-headline text-primary tracking-tight leading-tight">
            {recipe.recipeName}
          </CardTitle>
          <div className="flex flex-col gap-1">
            <CardDescription className="text-lg text-muted-foreground flex items-center gap-2">
              <ChefHat className="h-5 w-5 text-accent" />
              Handcrafted for your global palate
            </CardDescription>
            <p className="text-xs font-medium text-primary/70 uppercase tracking-widest mt-1">
              {recipe.dietarySuitability}
            </p>
          </div>
        </CardHeader>
        <CardContent className="pt-8 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Ingredients */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2 border-b border-accent/20 pb-2">
              <ListChecks className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-headline text-primary">Ingredients</h3>
            </div>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="md:col-span-7 space-y-6">
            <div className="flex items-center gap-2 border-b border-accent/20 pb-2">
              <Utensils className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-headline text-primary">Cooking Steps</h3>
            </div>
            <ol className="space-y-6">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="flex items-center justify-center h-7 w-7 rounded-full bg-primary text-primary-foreground text-xs font-bold shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/90 pt-0.5">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </CardContent>
      </Card>

      {showNutrients && (
        <NutrientDisplay recipeName={recipe.recipeName} />
      )}
    </div>
  );
}
