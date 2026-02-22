"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PageHeader } from "../page-header";
import { useState } from "react";
import {
  generateTripPlan,
} from "@/lib/actions";
import type { PersonalizedTripPlanningOutput } from "@/ai/flows/personalized-trip-planning-flow";
import { Loader2, Sparkles, MapPin, Wallet, Calendar, Languages } from "lucide-react";

const interests = [
  { id: "historical sites", label: "Historical Sites" },
  { id: "food", label: "Food" },
  { id: "nature", label: "Nature" },
  { id: "adventure", label: "Adventure" },
  { id: "culture", label: "Culture" },
  { id: "beaches", label: "Beaches" },
];

const formSchema = z.object({
  destination: z.string().min(1, "Destination is required."),
  budget: z.string().min(1, "Budget is required."),
  durationDays: z.coerce.number().int().positive("Duration must be a positive number."),
  interests: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one interest.",
  }),
  language: z.string({
    required_error: "Please select a language.",
  }),
});

export default function AiTravelAssistant() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PersonalizedTripPlanningOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      destination: "any",
      budget: "10000",
      durationDays: 5,
      interests: ["historical sites", "food"],
      language: "English",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await generateTripPlan(values);
      setResult(response);
    } catch (e) {
      setError("An error occurred while generating the trip plan. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Bharat AI - Travel Assistant"
        description="Plan your next trip with our intelligent AI. Just tell us your preferences!"
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Travel Preferences</CardTitle>
            <CardDescription>
              Fill in the details below to get a personalized itinerary.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="destination"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Destination</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Rajasthan, Kerala" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="budget"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Budget (in INR)</FormLabel>
                      <FormControl>
                        <Input type="text" placeholder="e.g., 20000" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="durationDays"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (in days)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="e.g., 7" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="interests"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-base">Interests</FormLabel>
                      </div>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {interests.map((interest) => (
                        <FormField
                          key={interest.id}
                          control={form.control}
                          name="interests"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={interest.id}
                                className="flex flex-row items-start space-x-3 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(interest.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([
                                            ...field.value,
                                            interest.id,
                                          ])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== interest.id
                                            )
                                          );
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  {interest.label}
                                </FormLabel>
                              </FormItem>
                            );
                          }}
                        />
                      ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="language"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Response Language</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a language" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="English">English</SelectItem>
                          <SelectItem value="Hindi">Hindi</SelectItem>
                          <SelectItem value="Tamil">Tamil</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-4 w-4" />
                      Generate Trip Plan
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card className="min-h-[500px]">
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Sparkles className="text-primary" /> Your AI-Generated Itinerary
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading && (
                <div className="flex flex-col items-center justify-center pt-16 text-center">
                  <Loader2 className="h-12 w-12 animate-spin text-primary" />
                  <p className="mt-4 text-lg text-muted-foreground">
                    Our AI is crafting your perfect journey...
                  </p>
                </div>
              )}
              {error && (
                <div className="flex flex-col items-center justify-center pt-16 text-center">
                  <p className="text-destructive">{error}</p>
                </div>
              )}
              {result && (
                <div className="space-y-6">
                  <Card className="bg-primary/10">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-primary-dark">Summary</CardTitle>
                      <CardDescription className="text-base">{result.overallSummary}</CardDescription>
                    </CardHeader>
                    <CardFooter className="flex-wrap gap-x-6 gap-y-2 text-sm">
                      <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/> {result.tripDurationDays} Days</div>
                      <div className="flex items-center gap-2"><Languages className="h-4 w-4"/> {result.language}</div>
                    </CardFooter>
                  </Card>
                  
                  <h3 className="font-headline text-xl font-semibold">Suggested Cities</h3>
                  <div className="space-y-4">
                    {result.suggestedCities.map((city, index) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-accent"/>{city.name}</CardTitle>
                          <CardDescription>{city.reason}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                          <div className="flex items-center gap-2 text-sm font-medium">
                            <Wallet className="h-4 w-4 text-muted-foreground" />
                            <span>Est. Cost: {city.estimatedCostPerPerson}</span>
                          </div>
                        </CardFooter>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
               {!loading && !result && !error && (
                <div className="flex flex-col items-center justify-center pt-16 text-center">
                    <p className="text-lg text-muted-foreground">
                        Your personalized trip plan will appear here.
                    </p>
                </div>
               )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
