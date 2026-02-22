"use server";

import { foodDishIdentifier, FoodDishIdentifierInput, FoodDishIdentifierOutput } from "@/ai/flows/food-dish-identifier-flow";
import { identifyMonument, MonumentIdentifierInput, MonumentIdentifierOutput } from "@/ai/flows/monument-identifier-flow";
import { personalizedTripPlanning, PersonalizedTripPlanningInput, PersonalizedTripPlanningOutput } from "@/ai/flows/personalized-trip-planning-flow";
import { chatbot, ChatbotInput, ChatbotOutput } from "@/ai/flows/chatbot-flow";

export const generateTripPlan = async (input: PersonalizedTripPlanningInput): Promise<PersonalizedTripPlanningOutput> => {
  try {
    return await personalizedTripPlanning(input);
  } catch (error) {
    console.error("Error in generateTripPlan:", error);
    throw new Error("Failed to generate trip plan.");
  }
};

export const identifyMonumentAction = async (input: MonumentIdentifierInput): Promise<MonumentIdentifierOutput> => {
  try {
    return await identifyMonument(input);
  } catch (error) {
    console.error("Error in identifyMonumentAction:", error);
    throw new Error("Failed to identify monument.");
  }
};

export const identifyFoodDishAction = async (input: FoodDishIdentifierInput): Promise<FoodDishIdentifierOutput> => {
  try {
    return await foodDishIdentifier(input);
  } catch (error) {
    console.error("Error in identifyFoodDishAction:", error);
    throw new Error("Failed to identify food dish.");
  }
};

export const getChatbotResponse = async (input: ChatbotInput): Promise<ChatbotOutput> => {
  try {
    return await chatbot(input);
  } catch (error) {
    console.error("Error in getChatbotResponse:", error);
    throw new Error("Failed to get chatbot response.");
  }
};
