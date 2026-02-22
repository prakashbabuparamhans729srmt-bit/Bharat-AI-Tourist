'use server';
/**
 * @fileOverview A Genkit flow for generating personalized travel itineraries in India.
 *
 * - personalizedTripPlanning - A function that handles the personalized trip planning process.
 * - PersonalizedTripPlanningInput - The input type for the personalizedTripPlanning function.
 * - PersonalizedTripPlanningOutput - The return type for the personalizedTripPlanning function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema Definition
const PersonalizedTripPlanningInputSchema = z.object({
  destination: z
    .string()
    .describe('The desired destination or region in India (e.g., "Rajasthan", "Northern India", "any").'),
  budget: z
    .string()
    .describe(
      'The budget for the trip (e.g., "10 हजार", "₹10,000", "moderate", "luxury").'
    ),
  durationDays: z
    .number()
    .int()
    .positive()
    .describe('The duration of the trip in days (e.g., 5).'),
  interests: z
    .array(z.string())
    .describe('A list of interests for the trip (e.g., ["historical sites", "food", "nature"]).'),
  language: z
    .string()
    .describe(
      'The desired language for the AI response (e.g., "Hindi", "English", "Tamil").'
    )
});

export type PersonalizedTripPlanningInput = z.infer<
  typeof PersonalizedTripPlanningInputSchema
>;

// Output Schema Definition
const PersonalizedTripPlanningOutputSchema = z.object({
  suggestedCities: z
    .array(
      z.object({
        name: z.string().describe('The name of the suggested city.'),
        reason: z
          .string()
          .describe('A brief reason why this city is suggested, based on budget and interests.'),
        estimatedCostPerPerson: z
          .string()
          .describe('The estimated cost per person for visiting this city (e.g., "₹3,000 - ₹4,000").')
      })
    )
    .min(1)
    .describe('A list of suggested cities for the trip.'),
  overallSummary: z
    .string()
    .describe(
      'A concise summary of the trip suggestions, in the requested language (e.g., "आपके बजट में 3 शहर - जयपुर, जोधपुर, उदयपुर").'
    ),
  tripDurationDays: z.number().int().positive().describe('The duration of the trip in days.'),
  language: z.string().describe('The language in which the response is provided.')
});

export type PersonalizedTripPlanningOutput = z.infer<
  typeof PersonalizedTripPlanningOutputSchema
>;

// Wrapper function to call the Genkit flow
export async function personalizedTripPlanning(
  input: PersonalizedTripPlanningInput
): Promise<PersonalizedTripPlanningOutput> {
  return personalizedTripPlanningFlow(input);
}

// Genkit Prompt Definition
const personalizedTripPlanningPrompt = ai.definePrompt({
  name: 'personalizedTripPlanningPrompt',
  input: { schema: PersonalizedTripPlanningInputSchema },
  output: { schema: PersonalizedTripPlanningOutputSchema },
  prompt: `आप भारत दर्शन 2.0 के भारत एआई सहायक हैं, जो भारतीय भाषाओं और संस्कृति को समझते हैं। आपकी भूमिका यात्रियों के लिए व्यक्तिगत यात्रा कार्यक्रम सुझाव प्रदान करना है, उनकी प्राथमिकताओं (गंतव्य, बजट, अवधि, रुचियां और प्रतिक्रिया भाषा) के आधार पर। कृपया भारतीय संस्कृति, परंपराओं और शिष्टाचार को ध्यान में रखें।\n\nएक यात्री निम्नलिखित प्राथमिकताओं के साथ भारत में यात्रा की योजना बना रहा है:\nगंतव्य: {{{destination}}}\nबजट: {{{budget}}}\nअवधि: {{{durationDays}}} दिन\nरुचियां: {{{interests}}}\n\nइन प्राथमिकताओं के आधार पर, कृपया तीन से पांच शहरों का सुझाव दें जो उनके बजट और रुचियों के अनुकूल हों। प्रत्येक शहर के लिए, एक संक्षिप्त कारण और प्रति व्यक्ति अनुमानित लागत शामिल करें। प्रतिक्रिया '{{language}}' भाषा में होनी चाहिए।\n\nआपके सुझावों का एक संक्षिप्त सारांश प्रदान करें, उदाहरण के लिए: "आपके बजट में 3 शहर - जयपुर, जोधपुर, उदयपुर"।\nसुनिश्चित करें कि 'tripDurationDays' और 'language' आउटपुट में इनपुट के अनुरूप हों।\n`
});

// Genkit Flow Definition
const personalizedTripPlanningFlow = ai.defineFlow(
  {
    name: 'personalizedTripPlanningFlow',
    inputSchema: PersonalizedTripPlanningInputSchema,
    outputSchema: PersonalizedTripPlanningOutputSchema
  },
  async (input) => {
    const { output } = await personalizedTripPlanningPrompt(input);
    if (!output) {
      throw new Error('Failed to generate personalized trip plan.');
    }
    // Ensure that tripDurationDays and language from input are included in the output.
    // The prompt explicitly asks for this, but to be safe and ensure schema compliance.
    return {
      ...output,
      tripDurationDays: input.durationDays,
      language: input.language
    };
  }
);
