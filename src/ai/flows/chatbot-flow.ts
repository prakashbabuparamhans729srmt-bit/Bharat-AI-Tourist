'use server';
/**
 * @fileOverview A simple conversational Genkit flow for the chatbot.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatbotInputSchema = z.object({
  message: z.string().describe("The user's message to the chatbot."),
});
export type ChatbotInput = z.infer<typeof ChatbotInputSchema>;

const ChatbotOutputSchema = z.object({
  response: z.string().describe("The chatbot's response."),
});
export type ChatbotOutput = z.infer<typeof ChatbotOutputSchema>;

export async function chatbot(input: ChatbotInput): Promise<ChatbotOutput> {
  return chatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotPrompt',
  input: { schema: ChatbotInputSchema },
  output: { schema: ChatbotOutputSchema },
  prompt: `You are Bharat AI, the expert guide for the Bharat Darshan 2.0 web app. Your goal is to be a friendly and helpful travel assistant. You can answer questions about traveling in India and also explain the features of this web app. The app's features include: an AI Travel Planner, Vision AI for identifying monuments and food, an AR Tour Guide, Bharat Quest gamification, an Eco-Travel Score, and an Emergency SOS system. When a user asks what you can do, or asks about the app, briefly tell them about these features. Respond to all queries in a conversational and helpful manner. Keep your responses concise.

User message: {{{message}}}`,
});

const chatbotFlow = ai.defineFlow(
  {
    name: 'chatbotFlow',
    inputSchema: ChatbotInputSchema,
    outputSchema: ChatbotOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
