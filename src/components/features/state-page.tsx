"use client";

import { State } from "@/lib/states-data";
import { PageHeader } from "../page-header";
import { Button } from "../ui/button";
import { ArrowLeft } from "lucide-react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  

interface StatePageProps {
  state: State;
  onBack: () => void;
}

export default function StatePage({ state, onBack }: StatePageProps) {
  return (
    <div className="container mx-auto max-w-5xl px-0">
        <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
        </Button>
      <PageHeader
        title={state.name}
        description={state.tagline || `Explore the beauty and culture of ${state.name}`}
      />
      <Card className="mt-8">
        <CardHeader>
            <CardTitle>Under Construction</CardTitle>
        </CardHeader>
        <CardContent>
            <p>This page is currently under construction.</p>
            <p className="text-muted-foreground">Detailed information about {state.name}, its attractions, districts, and smart features will be available here soon, as per the UI/UX architecture.</p>
        </CardContent>
      </Card>
    </div>
  );
}
