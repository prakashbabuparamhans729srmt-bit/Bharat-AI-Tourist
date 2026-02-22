"use client";

import { PageHeader } from "../page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Footprints,
  Droplets,
  Trash2,
  TreePine,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { Progress } from "../ui/progress";

const ecoStats = [
  {
    icon: Footprints,
    title: "Carbon Footprint",
    value: "45 kg CO2",
    description: "This Trip",
    color: "text-slate-500",
  },
  {
    icon: Droplets,
    title: "Water Saved",
    value: "120 Liters",
    description: "Via Eco Hotel",
    color: "text-blue-500",
  },
  {
    icon: Trash2,
    title: "Plastic Avoided",
    value: "2.5 kg",
    description: "By using refills",
    color: "text-amber-600",
  },
  {
    icon: TreePine,
    title: "Trees Planted",
    value: "5",
    description: "Your Contribution",
    color: "text-green-600",
  },
];

export default function EcoTravelScore() {
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Eco-Travel Score"
        description="Track your environmental impact and travel responsibly."
      />
      <div className="grid grid-cols-1 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-2xl">
              Your Travel Impact Dashboard
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ecoStats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                >
                  <Card className="text-center">
                    <CardHeader>
                      <stat.icon
                        className={`mx-auto h-10 w-10 ${stat.color}`}
                      />
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-sm font-semibold">{stat.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {stat.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 dark:bg-green-900/20">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-3">
              <ShieldCheck className="h-8 w-8 text-green-600" />
              Your Eco Rank: Green Traveler
            </CardTitle>
            <CardDescription>
              You're making a positive impact! Keep up the great work.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium text-green-700 dark:text-green-400">
                <span>Eco Score</span>
                <span>850 / 1000</span>
              </div>
              <Progress value={85} className="[&>*]:bg-green-500" />
              <p className="text-right text-xs text-muted-foreground">
                Next rank: Eco Champion at 900 points.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
