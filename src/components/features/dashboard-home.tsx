"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import {
  Card,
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
} from "lucide-react";
import { motion } from "framer-motion";

type Feature =
  | "dashboard"
  | "ai-assistant"
  | "image-recognition"
  | "emergency-sos"
  | "ar-guide"
  | "bharat-quest"
  | "eco-score";

const features = [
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

export default function DashboardHome({
  setActiveFeature,
}: {
  setActiveFeature: (feature: Feature) => void;
}) {
  return (
    <div className="space-y-8">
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

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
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
  );
}
