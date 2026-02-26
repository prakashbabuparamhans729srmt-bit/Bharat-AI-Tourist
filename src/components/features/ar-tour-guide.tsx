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
import { Video, Mic, Share2, Loader2, Camera, Landmark } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect, useRef } from "react";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";
import { identifyMonumentAction } from "@/lib/actions";
import type { MonumentIdentifierOutput } from "@/ai/flows/monument-identifier-flow";

export default function ArTourGuide() {
  const { toast } = useToast();
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(
    null
  );
  const videoRef = useRef<HTMLVideoElement>(null);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MonumentIdentifierOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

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
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });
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
          description:
            "Please enable camera permissions in your browser settings to use this feature.",
        });
      }
    };

    getCameraPermission();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [toast]);

  const handleCapture = async () => {
    if (!videoRef.current) return;
    setLoading(true);
    setResult(null);
    setError(null);

    const canvas = document.createElement("canvas");
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const context = canvas.getContext("2d");
    if (!context) {
      setError("Could not get canvas context.");
      toast({
        variant: "destructive",
        title: "Capture Error",
        description: "Could not process the camera image.",
      });
      setLoading(false);
      return;
    }
    context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);

    const blank = document.createElement("canvas");
    blank.width = canvas.width;
    blank.height = canvas.height;
    if (canvas.toDataURL() === blank.toDataURL()) {
      setError(
        "Camera is not providing a valid image. It might be warming up."
      );
      toast({
        variant: "destructive",
        title: "Capture Error",
        description: "Camera is not ready. Please try again in a moment.",
      });
      setLoading(false);
      return;
    }

    const photoDataUri = canvas.toDataURL("image/jpeg");

    try {
      const response = await identifyMonumentAction({ photoDataUri });
      if (
        response.monumentName.toLowerCase().includes("not a monument") ||
        response.monumentName.toLowerCase().includes("unknown")
      ) {
        setError(
          "No monument could be identified. Please try again with a clearer view."
        );
        setResult(null);
        toast({
          variant: "destructive",
          title: "Identification Failed",
          description: "No monument could be identified.",
        });
      } else {
        setResult(response);
      }
    } catch (e) {
      setError("Could not identify the monument. Please try again.");
      console.error(e);
      toast({
        variant: "destructive",
        title: "AI Error",
        description: "An error occurred during AI analysis.",
      });
    } finally {
      setLoading(false);
    }
  };

  const ResultCard = () => {
    if (loading) {
      return (
        <Card className="bg-background/80 backdrop-blur-sm text-center">
          <CardContent className="pt-6">
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto" />
            <p className="mt-4 text-lg text-muted-foreground">
              Identifying monument...
            </p>
          </CardContent>
        </Card>
      );
    }

    if (error && !result) {
      return (
        <Card className="bg-destructive/10 backdrop-blur-sm text-center">
          <CardContent className="pt-6">
            <p className="font-semibold text-destructive">{error}</p>
          </CardContent>
        </Card>
      );
    }

    if (result) {
      return (
        <Card className="bg-background/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-headline text-2xl flex items-center gap-2">
              <Landmark className="h-6 w-6 text-primary" />
              {result.monumentName}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>{result.historicalSignificance}</p>
            <div>
              <h4 className="font-bold mb-2">Key Facts:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {result.keyFacts.map((fact, index) => (
                  <li key={index}>{fact}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    title: "Coming Soon!",
                    description:
                      "Video guides will be available in a future update.",
                  })
                }
              >
                <Video className="mr-2 h-4 w-4" /> Video Guide
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    title: "Coming Soon!",
                    description:
                      "Audio guides will be available in a future update.",
                  })
                }
              >
                <Mic className="mr-2 h-4 w-4" /> Audio Guide
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  toast({
                    title: "Coming Soon!",
                    description:
                      "360° views will be available in a future update.",
                  })
                }
              >
                <Share2 className="mr-2 h-4 w-4" /> 360° View
              </Button>
            </div>
          </CardContent>
        </Card>
      );
    }

    return (
      <div className="text-center p-8 bg-black/30 rounded-lg backdrop-blur-sm">
        <h2 className="font-headline text-2xl text-white">
          Point at a monument
        </h2>
        <p className="text-white/80">
          Press the scan button to learn about it.
        </p>
      </div>
    );
  };

  return (
    <div className="container mx-auto max-w-5xl px-0">
      <PageHeader
        title="AR Tour Guide"
        description="Point your camera at a monument to bring its history to life."
      />
      <Card className="overflow-hidden">
        <div className="relative h-[70vh] w-full bg-black">
          <video
            ref={videoRef}
            className="h-full w-full object-cover brightness-75"
            autoPlay
            muted
            playsInline
          />

          <div className="absolute inset-0 flex flex-col items-center justify-between p-4">
            {hasCameraPermission === false && (
              <Alert variant="destructive" className="mt-4">
                <AlertTitle>Camera Access Required</AlertTitle>
                <AlertDescription>
                  Please allow camera access to use this feature. You may need
                  to refresh the page after granting permission.
                </AlertDescription>
              </Alert>
            )}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
              className="w-full max-w-md mt-auto mb-auto"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={
                    loading
                      ? "loading"
                      : result
                      ? "result"
                      : error
                      ? "error"
                      : "initial"
                  }
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <ResultCard />
                </motion.div>
              </AnimatePresence>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mt-6"
            >
              <Button
                onClick={handleCapture}
                disabled={loading || hasCameraPermission !== true}
                size="lg"
                className="h-20 w-20 rounded-full border-4 border-white bg-primary/70 text-white shadow-2xl backdrop-blur-sm hover:bg-primary"
                aria-label="Scan Monument"
              >
                {loading ? (
                  <Loader2 className="h-8 w-8 animate-spin" />
                ) : (
                  <Camera className="h-8 w-8" />
                )}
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
