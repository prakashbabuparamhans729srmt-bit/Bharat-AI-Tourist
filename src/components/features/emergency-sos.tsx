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
  ShieldCheck,
  MapPin,
  Phone,
  Video,
  Users,
  Hospital,
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

const features = [
  {
    icon: Phone,
    title: "Instant Alerts",
    description: "Alerts Police (100), Ambulance (108), and Fire (101).",
  },
  {
    icon: MapPin,
    title: "Live Location Sharing",
    description: "Location shared with emergency contacts and authorities.",
  },
  {
    icon: Video,
    title: "Automatic Recording",
    description: "Audio/video recording starts and is backed up to the cloud.",
  },
  {
    icon: Users,
    title: "Community SOS",
    description: "Alerts nearby Bharat Darshan users who can help.",
  },
  {
    icon: Hospital,
    title: "Nearby Help",
    description: "Shows nearest hospitals and police stations on the map.",
  },
  {
    icon: ShieldCheck,
    title: "24/7 Support",
    description: "Our dedicated safety team is always on standby.",
  },
];

export default function EmergencySos() {
  const { toast } = useToast();
  return (
    <div className="container mx-auto max-w-4xl px-0">
      <PageHeader
        title="Emergency SOS"
        description="Your safety is our priority. Help is just a tap away."
      />
      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <Card className="flex h-full flex-col items-center justify-center p-6 text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-40 w-40 items-center justify-center rounded-full bg-destructive/10 sm:h-48 sm:w-48"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute h-full w-full rounded-full bg-destructive/20"
              />
              <button
                onClick={() => toast({ title: "SOS", description: "Press and hold for 3 seconds to activate." })}
                className="relative z-10 flex h-32 w-32 cursor-pointer items-center justify-center rounded-full bg-destructive text-destructive-foreground shadow-lg sm:h-36 sm:w-36"
              >
                <div className="text-center">
                  <p className="text-3xl font-bold sm:text-4xl">SOS</p>
                  <p className="text-xs">PRESS & HOLD</p>
                </div>
              </button>
            </motion.div>
            <CardDescription className="mt-6">
              In an emergency, press and hold the button for 3 seconds to
              activate the SOS protocol.
            </CardDescription>
          </Card>
        </div>

        <div className="md:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">When Activated</CardTitle>
              <CardDescription>
                The following actions will be taken immediately to ensure your
                safety.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {features.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-start space-x-4"
                  >
                    <div className="mt-1 flex-shrink-0">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
