'use server';
/**
 * @fileOverview A Genkit flow for identifying monuments from a photo and providing historical facts.
 *
 * - identifyMonument - A function that handles the monument identification process.
 * - MonumentIdentifierInput - The input type for the identifyMonument function.
 * - MonumentIdentifierOutput - The return type for the identifyMonument function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MonumentIdentifierInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a monument, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type MonumentIdentifierInput = z.infer<typeof MonumentIdentifierInputSchema>;

const MonumentIdentifierOutputSchema = z.object({
  monumentName: z.string().describe('The name of the identified monument.'),
  historicalSignificance: z
    .string()
    .describe('A summary of the historical significance of the monument.'),
  keyFacts: z.array(z.string()).describe('An array of key facts or interesting details about the monument.'),
});
export type MonumentIdentifierOutput = z.infer<typeof MonumentIdentifierOutputSchema>;

export async function identifyMonument(input: MonumentIdentifierInput): Promise<MonumentIdentifierOutput> {
  return monumentIdentifierFlow(input);
}

const prompt = ai.definePrompt({
  name: 'monumentIdentifierPrompt',
  input: { schema: MonumentIdentifierInputSchema },
  output: { schema: MonumentIdentifierOutputSchema },
  prompt: `You are an expert historian and tour guide. Your task is to identify the monument in the provided image and give a concise summary of its historical significance and a few key facts.

Image of the monument: {{media url=photoDataUri}}`,
});

const monumentIdentifierFlow = ai.defineFlow(
  {
    name: 'monumentIdentifierFlow',
    inputSchema: MonumentIdentifierInputSchema,
    outputSchema: MonumentIdentifierOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
