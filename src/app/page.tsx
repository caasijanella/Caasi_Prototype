
"use client";

import React, { useState } from 'react';
import { generateTailoredRecipe, GenerateTailoredRecipeOutput } from "@/ai/flows/generate-tailored-recipe-flow";
import { CUISINES, DIETARY_PREFERENCES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RecipeCard } from "@/components/RecipeCard";
import { Globe, Search, Sparkles, Loader2, BookOpen, Filter, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function GlobalKitchenHome() {
  const [cuisine, setCuisine] = useState<string>("");
  const [ingredients, setIngredients] = useState<string>("");
  const [dietary, setDietary] = useState<string>("None");
  const [allergies, setAllergies] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [recipeData, setRecipeData] = useState<GenerateTailoredRecipeOutput | null>(null);
  const [recipeCount, setRecipeCount] = useState(0);
  const { toast } = useToast();

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!cuisine) {
      toast({
        variant: "destructive",
        title: "Cuisine Required",
        description: "Please select a cuisine to start your culinary journey.",
      });
      return;
    }

    setLoading(true);
    setRecipeData(null);
    try {
      const result = await generateTailoredRecipe({
        cuisine,
        optionalIngredients: ingredients,
        dietaryPreference: dietary === "None" ? undefined : dietary,
        allergies: allergies || undefined,
      });
      setRecipeData(result);
      setRecipeCount(prev => prev + 1);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Our chefs encountered an error. Please try again in a moment.",
      });
    } finally {
      setLoading(false);
    }
  }

  // Show nutrients every other generation session
  const showNutrients = recipeCount % 2 !== 0;

  return (
    <div className="min-h-screen flex flex-col items-center selection:bg-accent selection:text-primary">
      {/* Header */}
      <header className="w-full max-w-7xl px-6 py-10 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-default">
          <div className="p-2.5 rounded-xl bg-primary text-primary-foreground group-hover:rotate-12 transition-transform duration-300">
            <Globe className="h-6 w-6" />
          </div>
          <span className="text-2xl font-headline font-bold text-primary tracking-tight">
            Global Kitchen <span className="text-accent italic">AI</span>
          </span>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-muted-foreground uppercase tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">Our Story</a>
          <a href="#" className="hover:text-primary transition-colors">Cuisines</a>
          <a href="#" className="hover:text-primary transition-colors">Dietary</a>
        </nav>
      </header>

      <main className="w-full max-w-5xl px-6 pb-20 space-y-16">
        {/* Hero & Form Section */}
        <section className="text-center space-y-8 py-10">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-headline text-primary tracking-tighter leading-none">
              Discover the Flavors of the <span className="italic text-accent">Whole World</span>
            </h1>
            <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto leading-relaxed">
              Your personal AI chef specialized in global cuisines. Custom recipes for every diet and palate.
            </p>
          </div>

          <form onSubmit={handleGenerate} className="bg-white/50 backdrop-blur-sm p-8 rounded-[2rem] border border-primary/10 shadow-lg space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="space-y-3">
                <Label htmlFor="cuisine" className="text-sm font-semibold tracking-wider text-primary uppercase">
                  Select Cuisine
                </Label>
                <Select value={cuisine} onValueChange={setCuisine}>
                  <SelectTrigger id="cuisine" className="h-12 border-primary/20 bg-white rounded-xl focus:ring-primary">
                    <SelectValue placeholder="Which country's dish?" />
                  </SelectTrigger>
                  <SelectContent>
                    {CUISINES.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label htmlFor="dietary" className="text-sm font-semibold tracking-wider text-primary uppercase">
                  Dietary Preference
                </Label>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
                  <Select value={dietary} onValueChange={setDietary}>
                    <SelectTrigger id="dietary" className="h-12 pl-10 border-primary/20 bg-white rounded-xl focus:ring-primary">
                      <SelectValue placeholder="Any dietary needs?" />
                    </SelectTrigger>
                    <SelectContent>
                      {DIETARY_PREFERENCES.map((d) => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="ingredients" className="text-sm font-semibold tracking-wider text-primary uppercase">
                  Include Ingredients
                </Label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="ingredients"
                    placeholder="e.g. Chicken, Basil, Mushrooms"
                    value={ingredients}
                    onChange={(e) => setIngredients(e.target.value)}
                    className="h-12 pl-10 border-primary/20 bg-white rounded-xl focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="allergies" className="text-sm font-semibold tracking-wider text-primary uppercase">
                  Allergies (Avoid)
                </Label>
                <div className="relative">
                  <AlertTriangle className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="allergies"
                    placeholder="e.g. Nuts, Shellfish, Dairy"
                    value={allergies}
                    onChange={(e) => setAllergies(e.target.value)}
                    className="h-12 pl-10 border-primary/20 bg-white rounded-xl focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto px-12 h-14 bg-primary text-primary-foreground hover:bg-primary/90 text-lg rounded-2xl transition-all shadow-xl hover:shadow-primary/20 active:scale-95 group"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Crafting 3 unique options...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5 fill-accent text-accent group-hover:scale-125 transition-transform" />
                  Generate My Recipes
                </>
              )}
            </Button>
          </form>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="w-full py-10 flex flex-col items-center justify-center space-y-4 animate-pulse">
            <div className="h-10 w-64 bg-primary/10 rounded-lg" />
            <div className="h-4 w-96 bg-primary/5 rounded-lg" />
            <div className="w-full max-w-3xl h-96 bg-primary/5 rounded-2xl mt-10" />
          </div>
        )}

        {/* Recipe Display */}
        {recipeData && !loading && (
          <section id="recipe-result" className="scroll-mt-10 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="text-center mb-10 space-y-2">
              <h2 className="text-3xl font-headline text-primary">Your Personalized Menu</h2>
              <p className="text-muted-foreground">Select one of the three options our AI chefs prepared for you.</p>
            </div>
            
            <Tabs defaultValue="recipe-0" className="w-full">
              <div className="flex justify-center mb-8">
                <TabsList className="bg-primary/5 p-1 rounded-2xl h-auto border border-primary/10">
                  {recipeData.recipes.map((_, idx) => (
                    <TabsTrigger 
                      key={idx} 
                      value={`recipe-${idx}`}
                      className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm font-medium"
                    >
                      Option {idx + 1}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>

              {recipeData.recipes.map((recipe, idx) => (
                <TabsContent key={idx} value={`recipe-${idx}`}>
                  <RecipeCard 
                    recipe={recipe} 
                    showNutrients={showNutrients} 
                    cuisine={cuisine} 
                  />
                </TabsContent>
              ))}
            </Tabs>
            
            <div className="mt-16 text-center space-y-4">
              <p className="text-sm text-muted-foreground">Looking for something else? Try changing your ingredients or cuisine!</p>
              <Button 
                variant="outline" 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="rounded-xl border-primary/20 text-primary hover:bg-primary/5"
              >
                Refine Selection
              </Button>
            </div>
          </section>
        )}

        {!recipeData && !loading && (
          <section className="py-20 text-center space-y-6 opacity-60">
            <div className="inline-flex items-center justify-center p-6 rounded-full bg-primary/5 border border-primary/10">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
            <h2 className="text-2xl font-headline text-primary">Your Culinary Canvas is Ready</h2>
            <p className="max-w-md mx-auto text-muted-foreground">
              Choose a cuisine, set your preferences, and let artificial intelligence guide your next gourmet meal. 
            </p>
          </section>
        )}
      </main>

      <footer className="w-full border-t border-primary/10 py-12 bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <span className="font-headline font-bold text-lg text-primary">Global Kitchen AI</span>
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">© 2024 Elegant Culinary Arts</p>
          </div>
          <div className="flex gap-10 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
