"use client";

import { PageHeader } from "../page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Video, Mic, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect, useRef } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

export default function ArTourGuide() {
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        console.error("Camera API not available in this browser.");
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Not Supported",
          description: "Your browser does not support camera access.",
        });
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error("Error accessing camera:", error);
        setHasCameraPermission(false);
        toast({
          variant: "destructive",
          title: "Camera Access Denied",
          description: "Please enable camera permissions in your browser settings to use this feature.",
        });
      }
    };

    getCameraPermission();
  }, [toast]);


  return (
    <div className="container mx-auto max-w-5xl px-0">
      <PageHeader
        title="AR Tour Guide"
        description="Point your camera at a monument to bring its history to life."
      />
      <Card className="overflow-hidden">
        <div className="relative h-[70vh] w-full bg-black">
          <video ref={videoRef} className="h-full w-full object-cover brightness-75" autoPlay muted playsInline />
          
          <div className="absolute inset-0 flex flex-col items-center justify-between p-4">
            
            {hasCameraPermission === false && (
                <Alert variant="destructive" className="mt-4">
                  <AlertTitle>Camera Access Required</AlertTitle>
                  <AlertDescription>
                    Please allow camera access to use this feature. You may need to refresh the page after granting permission.
                  </AlertDescription>
                </Alert>
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
              className="w-full max-w-sm mt-auto mb-auto"
            >
              <Card className="bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">
                    Qutub Minar (1230 AD)
                  </CardTitle>
                  <CardDescription>
                    Point your camera to discover more.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">Built by:</span>
                    <span>Qutb-ud-din Aibak</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="font-semibold">Height:</span>
                    <span>73 meters</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold">Fun Fact:</span>
                    <span className="text-right">Leans 65 cm from vertical</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6 flex flex-wrap justify-center gap-4"
            >
              <Button variant="secondary" size="lg" onClick={() => toast({ title: "Coming Soon!", description: "Video guides will be available in a future update." })}>
                <Video className="mr-2 h-5 w-5" /> Watch Video
              </Button>
              <Button variant="secondary" size="lg" onClick={() => toast({ title: "Coming Soon!", description: "Audio guides will be available in a future update." })}>
                <Mic className="mr-2 h-5 w-5" /> Audio Guide
              </Button>
              <Button variant="secondary" size="lg" onClick={() => toast({ title: "Coming Soon!", description: "360° views will be available in a future update." })}>
                <Share2 className="mr-2 h-5 w-5" /> 360° View
              </Button>
            </motion.div>
          </div>
          <div className="absolute bottom-4 left-4 rounded-md bg-black/50 px-3 py-1 text-sm text-white">
            LIVE CAMERA VIEW
          </div>
        </div>
      </Card>
    </div>
  );
}
