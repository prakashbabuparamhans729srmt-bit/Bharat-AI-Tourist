'use server';
/**
 * @fileOverview A Genkit flow for identifying food dishes from an image.
 *
 * - foodDishIdentifier - A function that handles the food dish identification process.
 * - FoodDishIdentifierInput - The input type for the foodDishIdentifier function.
 * - FoodDishIdentifierOutput - The return type for the foodDishIdentifier function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';

const FoodDishIdentifierInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a food dish, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type FoodDishIdentifierInput = z.infer<typeof FoodDishIdentifierInputSchema>;

const FoodDishIdentifierOutputSchema = z.object({
  dishName: z.string().describe('The identified name of the food dish.'),
  description: z.string().describe('A detailed description of the food dish, including its origin and key ingredients.'),
  suggestedPlaces: z.array(z.string()).describe('A list of 3-5 popular and authentic places across India where this dish is famous or can be best enjoyed. Include city names.'),
});
export type FoodDishIdentifierOutput = z.infer<typeof FoodDishIdentifierOutputSchema>;

export async function foodDishIdentifier(input: FoodDishIdentifierInput): Promise<FoodDishIdentifierOutput> {
  return foodDishIdentifierFlow(input);
}

const prompt = ai.definePrompt({
  name: 'foodDishIdentifierPrompt',
  input: {schema: FoodDishIdentifierInputSchema},
  output: {schema: FoodDishIdentifierOutputSchema},
  model: googleAI.model('gemini-2.5-flash-image'),
  prompt: [
    {
      text:
        'You are an expert food critic and culinary guide for Indian cuisine. Your task is to identify the food dish in the provided image, provide a detailed description of it including its origin and key ingredients, and suggest 3-5 very popular and authentic places across India where this dish is famous or can be best enjoyed. Focus on well-known Indian dishes and popular Indian restaurants/locations. Ensure the output is valid JSON according to the schema provided.',
    },
    {media: {url: '{{{photoDataUri}}}'}},
  ],
});

const foodDishIdentifierFlow = ai.defineFlow(
  {
    name: 'foodDishIdentifierFlow',
    inputSchema: FoodDishIdentifierInputSchema,
    outputSchema: FoodDishIdentifierOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
