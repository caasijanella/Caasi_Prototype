'use server';
/**
 * @fileOverview A Genkit flow for generating multiple tailored recipes based on cuisine, ingredients, and dietary needs.
 *
 * - generateTailoredRecipe - A function that handles the recipe generation process.
 * - GenerateTailoredRecipeInput - The input type for the generateTailoredRecipe function.
 * - GenerateTailoredRecipeOutput - The return type for the generateTailoredRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredRecipeInputSchema = z.object({
  cuisine: z.string().describe('The desired cuisine for the recipe (e.g., "Italian", "Mexican").'),
  optionalIngredients: z.string().optional().describe('Optional ingredients to include, comma-separated.'),
  dietaryPreference: z.string().optional().describe('Preferred diet (e.g., "Vegan", "Keto").'),
  allergies: z.string().optional().describe('Allergies to avoid, comma-separated (e.g., "Nuts, Dairy").'),
});
export type GenerateTailoredRecipeInput = z.infer<typeof GenerateTailoredRecipeInputSchema>;

const RecipeSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  prepTime: z.string().describe('Estimated preparation and cooking time.'),
  ingredients: z.array(z.string()).describe('List of ingredients with quantities.'),
  instructions: z.array(z.string()).describe('Step-by-step cooking guide.'),
  dietarySuitability: z.string().describe('A brief note on how this recipe accommodates the specified dietary preferences and allergies.'),
});

const GenerateTailoredRecipeOutputSchema = z.object({
  recipes: z.array(RecipeSchema).describe('A list of 3 diverse recipe options matching the criteria.'),
});
export type GenerateTailoredRecipeOutput = z.infer<typeof GenerateTailoredRecipeOutputSchema>;

export async function generateTailoredRecipe(input: GenerateTailoredRecipeInput): Promise<GenerateTailoredRecipeOutput> {
  return generateTailoredRecipeFlow(input);
}

const generateTailoredRecipePrompt = ai.definePrompt({
  name: 'generateTailoredRecipePrompt',
  input: {schema: GenerateTailoredRecipeInputSchema},
  output: {schema: GenerateTailoredRecipeOutputSchema},
  prompt: `You are an expert global chef. Generate 3 distinct and creative recipe options based on:
- Cuisine: {{{cuisine}}}
{{#if optionalIngredients}}- Include these ingredients: {{{optionalIngredients}}}{{/if}}
{{#if dietaryPreference}}- Dietary Preference: {{{dietaryPreference}}}{{/if}}
{{#if allergies}}- STRICTLY AVOID these allergies: {{{allergies}}}{{/if}}

For each of the 3 recipes:
1. Provide a creative name.
2. List all ingredients with precise measurements.
3. Provide clear, numbered cooking instructions.
4. Add a "dietarySuitability" note confirming how it respects the user's constraints (e.g., "This recipe is 100% Vegan and Nut-Free").

Ensure the three options are diverse in style or preparation method within the chosen cuisine.`,
});

const generateTailoredRecipeFlow = ai.defineFlow(
  {
    name: 'generateTailoredRecipeFlow',
    inputSchema: GenerateTailoredRecipeInputSchema,
    outputSchema: GenerateTailoredRecipeOutputSchema,
  },
  async (input) => {
    const {output} = await generateTailoredRecipePrompt(input);
    return output!;
  }
);
