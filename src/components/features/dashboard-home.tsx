"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Bot,
  Camera,
  Siren,
  ScanEye,
  Trophy,
  Leaf,
  ArrowRight,
  MapPin,
  Newspaper,
} from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "../ui/button";
import { useToast } from "@/hooks/use-toast";
import { State, allLocations } from "@/lib/states-data";

type Feature =
  | "dashboard"
  | "ai-assistant"
  | "image-recognition"
  | "emergency-sos"
  | "ar-guide"
  | "bharat-quest"
  | "eco-score";

const appFeatures = [
  {
    id: "ai-assistant",
    icon: Bot,
    title: "Bharat AI",
    description: "Your personal travel assistant.",
  },
  {
    id: "image-recognition",
    icon: Camera,
    title: "Vision AI",
    description: "Identify monuments and food.",
  },
  {
    id: "ar-guide",
    icon: ScanEye,
    title: "AR Guide",
    description: "Bring history to life.",
  },
  {
    id: "bharat-quest",
    icon: Trophy,
    title: "Bharat Quest",
    description: "Gamify your travel experience.",
  },
  {
    id: "eco-score",
    icon: Leaf,
    title: "Eco Score",
    description: "Track your green footprint.",
  },
  {
    id: "emergency-sos",
    icon: Siren,
    title: "Emergency SOS",
    description: "Safety at your fingertips.",
  },
];

const heroImage = PlaceHolderImages.find((img) => img.id === "hero-dashboard");
const mapImage = PlaceHolderImages.find((img) => img.id === "interactive-map");
const featuredDestinations = [
  PlaceHolderImages.find((img) => img.id === "dest-taj-mahal"),
  PlaceHolderImages.find((img) => img.id === "dest-kerala"),
  PlaceHolderImages.find((img) => img.id === "dest-goa"),
  PlaceHolderImages.find((img) => img.id === "dest-manali"),
].filter(Boolean);

const travelUpdates = [
    { title: "Monsoon alert in Kerala", description: "Heavy rainfall expected in southern districts." },
    { title: "New train service to Leh", description: "First-ever direct train connecting Delhi to Leh." },
    { title: "UPI now accepted at all monuments", description: "Digital payments make entry seamless." },
];

export default function DashboardHome({
  setActiveFeature,
  onStateSelect,
}: {
  setActiveFeature: (feature: Feature | string) => void;
  onStateSelect: (state: State) => void;
}) {
  const { toast } = useToast();

  const handleDestinationClick = (destinationId: string) => {
    let stateCode = "";
    switch (destinationId) {
      case "dest-taj-mahal":
        stateCode = "UP"; // Uttar Pradesh
        break;
      case "dest-kerala":
        stateCode = "KL"; // Kerala
        break;
      case "dest-goa":
        stateCode = "GA"; // Goa
        break;
      case "dest-manali":
        stateCode = "HP"; // Himachal Pradesh
        break;
    }
    if (stateCode) {
      const state = allLocations.find((s) => s.code === stateCode);
      if (state) {
        onStateSelect(state);
      }
    }
  };

  return (
    <div className="space-y-12">
      <div className="relative h-64 w-full overflow-hidden rounded-lg md:h-80">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 md:p-8">
          <h1 className="font-headline text-4xl font-bold text-white md:text-5xl">
            Welcome to Bharat Darshan 2.0
          </h1>
          <p className="mt-2 max-w-2xl text-lg text-white/90">
            Your ultimate travel companion for exploring the wonders of India.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-headline text-3xl font-bold flex items-center gap-3"><MapPin className="text-primary"/> Featured Destinations</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredDestinations.map((dest, index) => (
            <motion.div
              key={dest!.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 15, stiffness: 150, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <Card 
                className="group h-full cursor-pointer overflow-hidden hover:shadow-xl"
                onClick={() => handleDestinationClick(dest!.id)}
              >
                <div className="relative h-40 w-full">
                  <Image src={dest!.imageUrl} alt={dest!.description} fill className="object-cover transition-transform group-hover:scale-105" data-ai-hint={dest!.imageHint} />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline">{dest!.description}</CardTitle>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="space-y-4 md:col-span-2">
            <h2 className="font-headline text-3xl font-bold flex items-center gap-3"><Newspaper className="text-primary"/> Travel Updates</h2>
            <Card>
                <CardContent className="pt-6">
                    <ul className="space-y-4">
                        {travelUpdates.map((update, index) => (
                            <li key={index} className="flex items-start gap-4 border-b pb-4 last:border-0 last:pb-0">
                                <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0" />
                                <div>
                                    <h3 className="font-semibold">{update.title}</h3>
                                    <p className="text-sm text-muted-foreground">{update.description}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        <div className="space-y-4">
            <h2 className="font-headline text-2xl font-bold">Interactive Map</h2>
            <Card className="overflow-hidden">
                {mapImage && <div className="relative aspect-video w-full">
                    <Image src={mapImage.imageUrl} alt={mapImage.description} fill className="object-cover" data-ai-hint={mapImage.imageHint}/>
                </div>}
                <CardContent className="p-4 text-center">
                    <Button onClick={() => toast({ title: "Coming Soon!", description: "The interactive map will be available in a future update." })}>Click on state to explore</Button>
                </CardContent>
            </Card>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="font-headline text-3xl font-bold">Application Features</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {appFeatures.map((feature, index) => (
            <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
            >
                <Card
                className="group h-full cursor-pointer transition-all hover:border-primary hover:shadow-lg"
                onClick={() => setActiveFeature(feature.id as Feature)}
                >
                <CardHeader className="flex flex-row items-center justify-between">
                    <div className="space-y-1">
                    <CardTitle className="font-headline flex items-center gap-3">
                        <feature.icon className="h-6 w-6 text-primary" />
                        {feature.title}
                    </CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </CardHeader>
                </Card>
            </motion.div>
            ))}
        </div>
      </div>
    </div>
  );
}
