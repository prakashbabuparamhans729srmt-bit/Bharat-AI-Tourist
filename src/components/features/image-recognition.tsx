"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "../page-header";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Upload, Landmark, UtensilsCrossed, Sparkles, MapPin } from "lucide-react";
import { identifyFoodDishAction, identifyMonumentAction } from "@/lib/actions";
import { FoodDishIdentifierOutput } from "@/ai/flows/food-dish-identifier-flow";
import { MonumentIdentifierOutput } from "@/ai/flows/monument-identifier-flow";

type IdentifierType = "monument" | "food";

const fileToDataUri = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function ImageRecognition() {
  const [loading, setLoading] = useState(false);
  const [monumentResult, setMonumentResult] =
    useState<MonumentIdentifierOutput | null>(null);
  const [foodResult, setFoodResult] =
    useState<FoodDishIdentifierOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<IdentifierType>("monument");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit for GenAI
        toast({
          title: "File too large",
          description: "Please select an image smaller than 4MB.",
          variant: "destructive",
        });
        return;
      }
      setMonumentResult(null);
      setFoodResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdentify = async () => {
    if (!fileInputRef.current?.files?.[0]) {
      toast({
        title: "No file selected",
        description: "Please select an image to identify.",
        variant: "destructive",
      });
      return;
    }
    const file = fileInputRef.current.files[0];
    setLoading(true);

    try {
      const photoDataUri = await fileToDataUri(file);
      if (activeTab === "monument") {
        const result = await identifyMonumentAction({ photoDataUri });
        setMonumentResult(result);
      } else {
        const result = await identifyFoodDishAction({ photoDataUri });
        setFoodResult(result);
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Identification failed",
        description:
          "Could not identify the image. Please try another one.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const ResultDisplay = () => {
    if (loading) {
      return (
        <div className="flex flex-col items-center justify-center pt-10 text-center">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">AI is analyzing the image...</p>
        </div>
      );
    }

    if (activeTab === "monument" && monumentResult) {
      return (
        <div className="space-y-4">
          <h3 className="font-headline text-2xl font-bold">{monumentResult.monumentName}</h3>
          <p className="text-muted-foreground">{monumentResult.historicalSignificance}</p>
          <h4 className="font-headline text-lg font-semibold">Key Facts</h4>
          <ul className="list-disc space-y-2 pl-5">
            {monumentResult.keyFacts.map((fact, index) => (
              <li key={index}>{fact}</li>
            ))}
          </ul>
        </div>
      );
    }

    if (activeTab === "food" && foodResult) {
      return (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <UtensilsCrossed className="h-8 w-8 text-primary" />
            <h3 className="font-headline text-2xl font-bold">
              {foodResult.dishName}
            </h3>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{foodResult.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Suggested Places</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {foodResult.suggestedPlaces.map((place, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                    <span>{place}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      );
    }
    
    if(!preview) {
        return <div className="text-center text-muted-foreground pt-10">Upload an image to get started.</div>
    }

    return <div className="text-center text-muted-foreground pt-10">AI analysis will appear here.</div>;
  };

  return (
    <div className="container mx-auto max-w-6xl px-0">
      <PageHeader
        title="Vision AI"
        description="Upload a photo of a monument or a food dish to learn more about it."
      />
      <Tabs
        defaultValue="monument"
        onValueChange={(value) => {
            setActiveTab(value as IdentifierType);
            setMonumentResult(null);
            setFoodResult(null);
        }}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="monument">
            <Landmark className="mr-2 h-4 w-4" /> Monument Identifier
          </TabsTrigger>
          <TabsTrigger value="food">
            <UtensilsCrossed className="mr-2 h-4 w-4" /> Food Identifier
          </TabsTrigger>
        </TabsList>
        <TabsContent value="monument" />
        <TabsContent value="food" />
      </Tabs>

      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Upload Image</CardTitle>
            <CardDescription>
              Select a photo from your device to identify.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <Input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full"
              />
            </div>
            {preview && (
              <div className="relative mt-4 h-64 w-full overflow-hidden rounded-md border">
                <Image
                  src={preview}
                  alt="Image preview"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={handleIdentify} disabled={loading || !preview} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Identifying...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" /> Identify Image
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        <Card className="min-h-[400px]">
          <CardHeader>
            <CardTitle className="font-headline">AI Analysis</CardTitle>
            <CardDescription>
              Here's what our AI found about your image.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResultDisplay />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
