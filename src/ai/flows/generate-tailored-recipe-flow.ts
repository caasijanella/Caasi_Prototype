'use server';
/**
 * @fileOverview A Genkit flow for generating tailored recipes based on cuisine and optional ingredients.
 *
 * - generateTailoredRecipe - A function that handles the recipe generation process.
 * - GenerateTailoredRecipeInput - The input type for the generateTailoredRecipe function.
 * - GenerateTailoredRecipeOutput - The return type for the generateTailoredRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredRecipeInputSchema = z.object({
  cuisine: z.string().describe('The desired cuisine for the recipe (e.g., "Italian", "Mexican", "Indian").'),
  optionalIngredients: z.string().optional().describe('Optional ingredients to include in the recipe, comma-separated (e.g., "chicken, broccoli, garlic").'),
});
export type GenerateTailoredRecipeInput = z.infer<typeof GenerateTailoredRecipeInputSchema>;

const GenerateTailoredRecipeOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  prepTime: z.string().describe('The estimated preparation and cooking time for the recipe (e.g., "30 minutes", "1 hour 15 minutes").'),
  ingredients: z.array(z.string()).describe('A list of ingredients required for the recipe, with quantities.'),
  instructions: z.array(z.string()).describe('A step-by-step guide on how to prepare the recipe.'),
});
export type GenerateTailoredRecipeOutput = z.infer<typeof GenerateTailoredRecipeOutputSchema>;

export async function generateTailoredRecipe(input: GenerateTailoredRecipeInput): Promise<GenerateTailoredRecipeOutput> {
  return generateTailoredRecipeFlow(input);
}

const generateTailoredRecipePrompt = ai.definePrompt({
  name: 'generateTailoredRecipePrompt',
  input: {schema: GenerateTailoredRecipeInputSchema},
  output: {schema: GenerateTailoredRecipeOutputSchema},
  prompt: `You are an expert chef specializing in creating unique and delicious recipes.

Generate a detailed recipe based on the following criteria:
- Cuisine: {{{cuisine}}}
{{#if optionalIngredients}}- Optional Ingredients to include: {{{optionalIngredients}}}{{/if}}

The recipe should include:
1. A creative and appealing recipe name.
2. Estimated preparation and cooking time.
3. A list of ingredients with quantities.
4. Step-by-step instructions.

Ensure the recipe is unique and clearly structured for easy understanding.`,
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
